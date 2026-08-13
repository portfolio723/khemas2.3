import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QuoteForm } from "./QuoteForm";

export function QuoteModal({
  open,
  onOpenChange,
  selectedProduct,
  source,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: string | undefined;
  source: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-32px)] overflow-y-auto rounded-2xl sm:max-w-[540px]">
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl">Get a Quote</DialogTitle>
          <DialogDescription>
            Share your requirements and our team will help you select the right rotameter.
          </DialogDescription>
        </DialogHeader>
        <QuoteForm selectedProduct={selectedProduct} source={source} layout="stack" />
      </DialogContent>
    </Dialog>
  );
}
