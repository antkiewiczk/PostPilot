"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";
import { SavedPropositions, Post } from "@/lib/types";
import { Download, ArrowLeft, Copy, Lightbulb } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { generatePropositionsPdf } from "@/lib/pdf-generator";

const SAVED_PROPOSITIONS_KEY = "postpilot_saved_propositions";

export default function PropositionsPage() {
  const router = useRouter();
  const [savedData, setSavedData] = useState<SavedPropositions | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(SAVED_PROPOSITIONS_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as SavedPropositions;
        requestAnimationFrame(() => {
          setSavedData(parsed);
        });
        requestAnimationFrame(() => {
          setIsLoading(false);
        });
      } catch {
        requestAnimationFrame(() => {
          setSavedData(null);
        });
        requestAnimationFrame(() => {
          setIsLoading(false);
        });
      }
    } else {
      requestAnimationFrame(() => {
        setIsLoading(false);
      });
    }
  }, []);

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownloadPdf = () => {
    if (savedData) {
      generatePropositionsPdf(savedData);
    }
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--color-background)" }}
      >
        <div
          className="animate-spin w-8 h-8 border-4 border-[var(--color-primary)] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!savedData) {
    return (
      <div
        className="min-h-screen"
        style={{ backgroundColor: "var(--color-background)" }}
      >
        <header
          className="border-b sticky top-0 z-10"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Wróć
            </Button>
            <Logo size="md" />
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 py-12">
          <div className="text-center py-16">
            <div
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
              style={{ backgroundColor: "#FFF4ED" }}
            >
              <Lightbulb
                className="w-10 h-10"
                style={{ color: "var(--color-primary)" }}
              />
            </div>
            <h1
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Brak zapisanych propozycji
            </h1>
            <p
              className="text-lg mb-8"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Ukończ kreator, aby wygenerować i zapisać pomysły na posty.
            </p>
            <Button onClick={() => router.push("/wizard")}>
              Rozpocznij kreator
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const { userInput, content } = savedData;

  const groupedByWeek = content.posts.reduce(
    (acc, post) => {
      if (!acc[post.week]) acc[post.week] = [];
      acc[post.week].push(post);
      return acc;
    },
    {} as Record<number, Post[]>,
  );

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <header
        className="border-b sticky top-0 z-10"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Wróć
            </Button>
            <Logo size="md" />
          </div>
          <Button variant="outline" onClick={handleDownloadPdf}>
            <Download className="w-4 h-4 mr-2" />
            Pobierz PDF
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            Twoje propozycje postów
          </h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            Wygenerowano: {formatDate(new Date(savedData.timestamp).toISOString())}
          </p>
        </div>

        <Card className="mb-8 border-0 shadow-sm">
          <div className="p-6">
            <h2
              className="text-lg font-semibold mb-4"
              style={{ color: "var(--color-text-primary)" }}
            >
              Podsumowanie konfiguracji
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Typ biznesu
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.businessType === "hairdresser" ? "Fryzjer" : "Restauracja"}
                </p>
              </div>
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Lokalizacja
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.location}
                </p>
              </div>
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Model cenowy
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.pricingModel}
                </p>
              </div>
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Grupa docelowa
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.target === "premium"
                    ? "Premium"
                    : userInput.target === "normal"
                    ? "Normalna"
                    : "Budżetowa"}
                </p>
              </div>
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Platformy
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.socialMedia.join(", ")}
                </p>
              </div>
              <div>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Pakiet
                </p>
                <p
                  className="font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {userInput.package} PLN
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          {Object.entries(groupedByWeek)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([week, posts]) => (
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
                    Tydzień {week}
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
                            setExpandedPost(
                              expandedPost === postId ? null : postId,
                            )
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
                                  Pomysł na realizację
                                </span>
                              </div>
                              <p
                                style={{ color: "var(--color-text-secondary)" }}
                              >
                                {post.ideas}
                              </p>
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span
                                  className="text-sm font-medium"
                                  style={{ color: "var(--color-text-primary)" }}
                                >
                                  Treść posta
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
                                      Skopiowano!
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4 mr-1" />
                                      Kopiuj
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
                                  Hashtagi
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
                                      Skopiowano!
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4 mr-1" />
                                      Kopiuj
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
      </main>
    </div>
  );
}
