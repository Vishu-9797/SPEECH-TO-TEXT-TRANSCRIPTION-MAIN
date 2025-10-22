import { Mic, Square, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecordingControlsProps {
  isListening: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onFileUpload: (file: File) => void;
  disabled?: boolean;
}

const RecordingControls = ({
  isListening,
  onStartRecording,
  onStopRecording,
  onFileUpload,
  disabled = false,
}: RecordingControlsProps) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
      {!isListening ? (
        <>
          <Button
            onClick={onStartRecording}
            disabled={disabled}
            size="lg"
            className={cn(
              "gap-2 px-8 h-14 text-lg font-semibold",
              "bg-gradient-primary hover:shadow-glow transition-all duration-300",
              "hover:scale-105"
            )}
          >
            <Mic className="h-5 w-5" />
            Start Recording
          </Button>

          <div className="relative">
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              disabled={disabled}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              id="audio-upload"
            />
            <Button
              variant="outline"
              size="lg"
              disabled={disabled}
              className="gap-2 px-8 h-14 text-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              asChild
            >
              <label htmlFor="audio-upload" className="cursor-pointer">
                <Upload className="h-5 w-5" />
                Upload Audio File
              </label>
            </Button>
          </div>
        </>
      ) : (
        <Button
          onClick={onStopRecording}
          size="lg"
          className="gap-2 px-8 h-14 text-lg font-semibold bg-destructive hover:bg-destructive/90 transition-all duration-300 hover:scale-105"
        >
          <Square className="h-5 w-5" />
          Stop Recording
        </Button>
      )}
    </div>
  );
};

export default RecordingControls;
