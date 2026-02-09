"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { translations } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { WizardState, GeneratedContent, Post, SavedPropositions } from "@/lib/types";
import { Copy, Download, RefreshCw, Zap, Lightbulb } from "lucide-react";
import { generatePropositionsPdf } from "@/lib/pdf-generator";

interface Step6ResultsProps {
  t: (typeof translations)["pl"];
  state: WizardState;
  onReset: () => void;
}

const SAVED_PROPOSITIONS_KEY = "postpilot_saved_propositions";

export function Step6Results({ t, state, onReset }: Step6ResultsProps) {
  const router = useRouter();
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const generate = async () => {
      if (!state.businessType || !state.location || !state.socialMedia?.length) {
        setError("Missing required fields. Please restart the wizard.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessType: state.businessType,
            location: state.location,
            pricingModel: state.pricingModel,
            target: state.target,
            socialMedia: state.socialMedia,
            package: state.package,
            categoryAnswers: state.categoryAnswers,
            language: state.language,
            isDemo: state.isDemo,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to generate content");
        }

        const result = await response.json();
        setContent(result);

        const savedPropositions: SavedPropositions = {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          userInput: {
            businessType: state.businessType || "",
            location: state.location,
            pricingModel: state.pricingModel,
            target: state.target,
            socialMedia: state.socialMedia || [],
            package: state.package || 0,
            language: state.language,
            categoryAnswers: state.categoryAnswers,
          },
          content: result,
        };
        localStorage.setItem(
          SAVED_PROPOSITIONS_KEY,
          JSON.stringify(savedPropositions),
        );

        router.push("/propositions");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : t.common.error);
      } finally {
        setLoading(false);
      }
    };

    generate();
  }, [state.businessType, state.location, state.socialMedia, state.pricingModel, state.target, state.package, state.categoryAnswers, state.language, state.isDemo, t]);

  const savePdf = () => {
    if (!content) return;
    const saved = localStorage.getItem(SAVED_PROPOSITIONS_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as SavedPropositions;
        generatePropositionsPdf(parsed);
      } catch {
        console.error("Failed to parse saved propositions");
      }
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const upgradeUrl = state.isDemo ? "/wizard" : undefined;

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="relative inline-block">
          <RefreshCw
            className="w-12 h-12 animate-spin mx-auto mb-6"
            style={{ color: "var(--color-primary)" }}
          />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
            <Lightbulb
              className="w-6 h-6 animate-pulse"
              style={{ color: "var(--color-primary-light)" }}
            />
          </div>
        </div>
        <p
          className="text-lg font-medium"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {t.common.loading}
        </p>
        <p
          className="text-sm mt-2"
          style={{ color: "var(--color-text-muted)" }}
        >
          Tworzymy kreatywne pomysły dla Ciebie...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="mb-4" style={{ color: "#DC2F02" }}>
          {error}
        </p>
        <Button onClick={onReset}>{t.common.startOver}</Button>
      </div>
    );
  }

  if (!content) return null;

  const groupedByWeek = content.posts.reduce(
    (acc, post) => {
      if (!acc[post.week]) acc[post.week] = [];
      acc[post.week].push(post);
      return acc;
    },
    {} as Record<number, Post[]>,
  );

  return (
    <div className="space-y-6">
      <div className="text-center space-y-3">
        <h2
          className="text-2xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
        >
          {t.wizard.step6.title}
        </h2>
        <p style={{ color: "var(--color-text-secondary)" }}>
          {t.wizard.step6.subtitle}
        </p>
      </div>

      {state.isDemo && (
        <Card
          className="border-0 shadow-lg"
          style={{ backgroundColor: "#FFF4ED" }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <Badge
                style={{
                  backgroundColor: "white",
                  color: "var(--color-primary-dark)",
                }}
              >
                {t.wizard.step6.demoBanner}
              </Badge>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--color-primary-dark)" }}
              >
                {t.wizard.step6.demoText}
              </p>
            </div>
          </div>
          {upgradeUrl && (
            <Button className="mt-4 w-full shadow-md" onClick={onReset}>
              {t.wizard.step6.upgradeCta}
            </Button>
          )}
        </Card>
      )}

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={savePdf}>
          <Download className="w-4 h-4 mr-2" />
          {t.wizard.step6.savePdf}
        </Button>
        <Button variant="outline" onClick={onReset}>
          {t.wizard.step6.startOver}
        </Button>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedByWeek).map(([week, posts]) => (
          <div key={week}>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {week}
              </div>
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.wizard.step6.week}
              </h3>
            </div>
            <div className="space-y-4">
              {posts.map((post, index) => {
                const postId = `${week}-${index}`;
                return (
                  <Card
                    key={postId}
                    className="overflow-hidden border-0 shadow-sm"
                  >
                    <div
                      className="flex items-center justify-between cursor-pointer p-4"
                      style={{ backgroundColor: "var(--color-surface)" }}
                      onClick={() =>
                        setExpandedPost(expandedPost === postId ? null : postId)
                      }
                    >
                      <div className="flex items-center gap-3">
                        <Badge
                          className="capitalize"
                          style={{
                            backgroundColor: "#F3F4F6",
                            color: "var(--color-text-secondary)",
                          }}
                        >
                          {post.platform}
                        </Badge>
                        <span
                          className="font-medium"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {post.day}
                        </span>
                        <span style={{ color: "var(--color-text-muted)" }}>
                          {post.date}
                        </span>
                      </div>
                      <Badge
                        className="capitalize"
                        style={{
                          backgroundColor: "var(--color-primary)",
                          color: "white",
                        }}
                      >
                        {post.type}
                      </Badge>
                    </div>

                    {expandedPost === postId && (
                      <div
                        className="border-t p-4 space-y-4"
                        style={{ borderColor: "var(--color-border)" }}
                      >
                        <div
                          className="rounded-xl p-4"
                          style={{ backgroundColor: "#FFF4ED" }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb
                              className="w-4 h-4"
                              style={{ color: "var(--color-primary)" }}
                            />
                            <span
                              className="text-sm font-medium"
                              style={{ color: "var(--color-primary-dark)" }}
                            >
                              {t.wizard.step6.ideasLabel}
                            </span>
                          </div>
                          <p style={{ color: "var(--color-text-secondary)" }}>
                            {post.ideas}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className="text-sm font-medium"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              {t.wizard.step6.copyLabel}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                copyToClipboard(post.copy, `copy-${postId}`);
                              }}
                            >
                              {copied === `copy-${postId}` ? (
                                <>
                                  <Copy className="w-4 h-4 mr-1" />
                                  {t.common.copied}
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4 mr-1" />
                                  {t.wizard.step6.copyToClipboard}
                                </>
                              )}
                            </Button>
                          </div>
                          <div
                            className="rounded-xl p-4 whitespace-pre-wrap text-sm"
                            style={{
                              backgroundColor: "#F9FAFB",
                              color: "var(--color-text-secondary)",
                            }}
                          >
                            {post.copy}
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className="text-sm font-medium"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              {t.wizard.step6.hashtagsLabel}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                copyToClipboard(
                                  post.hashtags.join(" "),
                                  `hashtags-${postId}`,
                                );
                              }}
                            >
                              {copied === `hashtags-${postId}` ? (
                                <>
                                  <Copy className="w-4 h-4 mr-1" />
                                  {t.common.copied}
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4 mr-1" />
                                  {t.wizard.step6.copyToClipboard}
                                </>
                              )}
                            </Button>
                          </div>
                          <p style={{ color: "var(--color-primary)" }}>
                            {post.hashtags.join(" ")}
                          </p>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
