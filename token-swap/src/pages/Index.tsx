import { Form } from '@/components/swap/Form';

const MainPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold mb-1">Token Swap</h1>
          <p className="text-muted-foreground text-sm">
            Exchange tokens at the best rates
          </p>
        </div>
        <Form />
      </div>
    </main>
  );
};

export default MainPage;
