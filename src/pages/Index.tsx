import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ActionSelect } from "@/components/ActionSelect";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { OutputDisplay } from "@/components/OutputDisplay";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Zap } from "lucide-react";

const Index = () => {
  const [userText, setUserText] = useState("");
  const [selectedAction, setSelectedAction] = useState("rewrite");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAskAI = async () => {
    if (!userText.trim()) {
      toast({
        variant: "destructive",
        title: "No text provided",
        description: "Please enter some text to transform.",
      });
      return;
    }

    setIsLoading(true);
    setResult("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ask`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ userText, selectedAction }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data.result);
    } catch (error) {
      console.error("Error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to process your request",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-glow">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">AskEase</h1>
              <p className="text-xs text-muted-foreground">AI-powered text assistant</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="space-y-6">
          {/* Hero Text */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Transform your text <span className="text-gradient">effortlessly</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Paste your text below, choose an action, and let AI do the work.
            </p>
          </div>

          {/* Input Card */}
          <div className="bg-card rounded-2xl border border-border shadow-soft p-4 md:p-6 space-y-4">
            <div>
              <label htmlFor="user-text" className="block text-sm font-medium text-foreground mb-2">
                Your Text
              </label>
              <Textarea
                id="user-text"
                placeholder="Paste your message, email, or any text here..."
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                disabled={isLoading}
                className="min-h-[160px] resize-none bg-background border-border focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground mt-1.5 text-right">
                {userText.length} characters
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Action
                </label>
                <ActionSelect
                  value={selectedAction}
                  onValueChange={setSelectedAction}
                  disabled={isLoading}
                />
              </div>
              <div className="sm:self-end">
                <Button
                  onClick={handleAskAI}
                  disabled={isLoading || !userText.trim()}
                  size="lg"
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow hover:shadow-lg transition-all duration-200"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Ask AI
                </Button>
              </div>
            </div>
          </div>

          {/* Output Section */}
          {isLoading && (
            <div className="bg-card rounded-2xl border border-border shadow-soft p-4 md:p-6">
              <LoadingSpinner />
            </div>
          )}

          {result && !isLoading && (
            <div className="bg-card rounded-2xl border border-border shadow-soft p-4 md:p-6">
              <OutputDisplay result={result} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container max-w-3xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Powered by AI • Made for everyday communication
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
