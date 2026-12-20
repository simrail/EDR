import React, { Suspense } from 'react';
import "./index.css"
import { Spinner } from "flowbite-react";
import { useSoundNotification } from "./EDR/hooks/useSoundNotification";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import { SupportsWebp } from './EDR/functions/webp';
import ServerSelect from './SelectMenu/ServerSelect';
import { useTranslation } from 'react-i18next';
import TrainSelect from "./SelectMenu/TrainSelect";
import Sirius from "./Sirius";
import PostSelect from './SelectMenu/PostSelect';
import Edr from "./EDR";

function App() {
    const [SoundNotification, playSoundNotification] = useSoundNotification();
    let [isWebpSupported, setIsWebpSupported] = React.useState(false);
    const { t } = useTranslation();

    React.useEffect(() => {
        void SupportsWebp().then(result => setIsWebpSupported(result));
        const storedDarkMode = localStorage.getItem("flowbite-theme-mode");
        let darkMode = storedDarkMode || (window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light");
        if (!storedDarkMode) {
            localStorage.setItem("flowbite-theme-mode", darkMode);
        }
        const html = document.getElementsByTagName("html")[0];
        html.setAttribute("class", darkMode);
    }, [isWebpSupported]);

    return <SnackbarProvider autoHideDuration={3000} maxSnack={3}>
        <SoundNotification />
        <div className="min-h-screen dark:bg-slate-800 text-black dark:text-white">
            <BrowserRouter>
                <Suspense fallback={<div className="flex items-center justify-around w-full"><div><Spinner /> {t("APP_loading")}</div></div>}>
                    <Routes>
                        <Route path="/" element={<ServerSelect isWebpSupported={isWebpSupported} />} />
                        <Route path="/:serverCode" element={<PostSelect isWebpSupported={isWebpSupported} />} />
                        <Route path="/:serverCode/trains" element={<TrainSelect />} />
                        <Route path="/:serverCode/station/:post" element={<Edr playSoundNotification={playSoundNotification} isWebpSupported={isWebpSupported} />} />
                        <Route path="/:serverCode/train/:trainNumber" element={<Sirius isWebpSupported={isWebpSupported} />} />
                    </Routes>
                </Suspense>
            </BrowserRouter>
        </div>
    </SnackbarProvider>
}

export default App;
