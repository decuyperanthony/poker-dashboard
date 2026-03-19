import { AppRouter } from '@/app/router';
import { LocaleProvider } from '@/i18n';

const App = () => {
  return (
    <LocaleProvider>
      <AppRouter />
    </LocaleProvider>
  );
};

export { App };
