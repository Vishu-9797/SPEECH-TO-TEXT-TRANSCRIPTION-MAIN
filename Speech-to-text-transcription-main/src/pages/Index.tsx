import { AlertCircle, Mic2 } from "lucide-react";
import TranscriptionArea from "@/components/TranscriptionArea";
import RecordingControls from "@/components/RecordingControls";
import LanguageSelector from "@/components/LanguageSelector";
import useSpeechRecognition from "@/hooks/useSpeechRecognition";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const {
    isListening,
    transcript,
    language,
    isSupported,
    startListening,
    stopListening,
    setLanguage,
  } = useSpeechRecognition();
  const { toast } = useToast();

  const handleFileUpload = async (file: File) => {
    toast({
      title: "File Upload",
      description: "Audio file transcription coming soon! Use live recording for now.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-primary">
              <Mic2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Speech to Text
              </h1>
              <p className="text-sm text-muted-foreground">
                Real-time transcription powered by your browser
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Browser Support Alert */}
          {!isSupported && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Speech recognition is not supported in this browser. Please use
                Google Chrome or Microsoft Edge for the best experience.
              </AlertDescription>
            </Alert>
          )}

          {/* Language Selection */}
          <div className="flex justify-center">
            <div className="bg-card rounded-xl border border-border shadow-soft p-4">
              <LanguageSelector
                value={language}
                onChange={setLanguage}
                disabled={isListening}
              />
            </div>
          </div>

          {/* Recording Controls */}
          <RecordingControls
            isListening={isListening}
            onStartRecording={startListening}
            onStopRecording={stopListening}
            onFileUpload={handleFileUpload}
            disabled={!isSupported}
          />

          {/* Transcription Display */}
          <TranscriptionArea transcript={transcript} isListening={isListening} />

          {/* Features Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="text-center p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl mb-2">🎤</div>
              <h3 className="font-semibold text-foreground mb-2">Real-time</h3>
              <p className="text-sm text-muted-foreground">
                Instant transcription as you speak
              </p>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl mb-2">🌍</div>
              <h3 className="font-semibold text-foreground mb-2">Multilingual</h3>
              <p className="text-sm text-muted-foreground">
                Supports 12+ languages
              </p>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl mb-2">💾</div>
              <h3 className="font-semibold text-foreground mb-2">Export</h3>
              <p className="text-sm text-muted-foreground">
                Copy or download your text
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
