import { Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface TranscriptionAreaProps {
  transcript: string;
  isListening: boolean;
}

const TranscriptionArea = ({ transcript, isListening }: TranscriptionAreaProps) => {
  const { toast } = useToast();

  const handleCopy = async () => {
    if (!transcript) return;
    
    try {
      await navigator.clipboard.writeText(transcript);
      toast({
        title: "Copied!",
        description: "Text copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy text",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    if (!transcript) return;

    const blob = new Blob([transcript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transcription-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Transcription saved as text file",
    });
  };

  return (
    <div className="relative">
      <div className="bg-card rounded-xl border border-border shadow-soft p-6 min-h-[300px] transition-all duration-300">
        {isListening && (
          <div className="absolute top-4 right-4 flex items-center gap-2 text-success text-sm font-medium">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
            </span>
            Recording...
          </div>
        )}
        
        <div className="prose prose-lg max-w-none">
          {transcript ? (
            <p className="text-foreground whitespace-pre-wrap">{transcript}</p>
          ) : (
            <p className="text-muted-foreground italic">
              {isListening
                ? "Listening... Start speaking to see transcription here"
                : "Your transcription will appear here"}
            </p>
          )}
        </div>
      </div>

      {transcript && (
        <div className="flex gap-2 mt-4">
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Copy className="h-4 w-4" />
            Copy Text
          </Button>
          <Button
            onClick={handleDownload}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      )}
    </div>
  );
};

export default TranscriptionArea;
