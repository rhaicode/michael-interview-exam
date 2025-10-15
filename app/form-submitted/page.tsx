import { Check } from 'lucide-react';

export default function FormSubmitted() {
  return (
    <div className="fixed w-screen h-screen overflow-hidden bg-background flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-4 text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
            <Check className="w-10 h-10 text-white" strokeWidth={3} />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Form Submitted</h1>
        <p className="text-secondary text-base">Thank you for answering the form</p>
      </div>
    </div>
  );
}
