import React from 'react';
import type { Preview } from '@storybook/react-vite'
import { IonApp } from '@ionic/react';
import { MemoryRouter } from "react-router-dom";
import "../src/i18next";

// Default CSS
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export const decorators = [
    (StoryFn: () => React.ReactNode) => (
        <MemoryRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
            <IonApp>
                {StoryFn()}
            </IonApp>
        </MemoryRouter>
    ),
];

export default preview;