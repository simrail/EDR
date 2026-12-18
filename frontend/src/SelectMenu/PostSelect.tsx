import React from "react";
import { SelectMenuLayout } from "./Layout";
import { getPlayer, getServers, getStations } from "../api/api";
import { Spinner } from "flowbite-react";
import { PostCard } from "./PostCard";
import { useTranslation } from "react-i18next";
import { Server, Station } from "@simrail/types";
import { useParams } from "react-router-dom";
import { SubNavigationProps } from "../EDR/components/SubNavigation";
import { getPreviousAndNextServer } from "../EDR/functions/subNavigation";
import { ISteamUser } from "../config/ISteamUser";

type Props = {
    isWebpSupported: boolean,
}

export const PostSelect: React.FC<Props> = ({ isWebpSupported }) => {
    const [postFilter, setPostFilter] = React.useState<Station[] | undefined>([]);
    const [searchPostInput, setSearchPostInput] = React.useState('');
    const [posts, setPosts] = React.useState<Station[] | undefined>();
    const [servers, setServers] = React.useState<Server[] | undefined>();
    const [players, setPlayers] = React.useState<ISteamUser[] | undefined>();
    const [subNavigationItems, setSubNavigationItems] = React.useState<SubNavigationProps>();
    const { serverCode } = useParams();
    const { t } = useTranslation();
    const sorter = new Intl.Collator("pl", { usage: "sort" });
    const polishChars: { [string: string]: string } = {
        ą: "a",
        ć: "c",
        ę: "e",
        ł: "l",
        ń: "n",
        ó: "o",
        ś: "s",
        ź: "z",
        ż: "z"
    };
    const normalizer = (str: string) => {
        return str
            .toLowerCase()
            .replace(/[ąćęłńóśźż]/g, char => polishChars[char])
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    React.useEffect(() => {
        if (!serverCode) return;
        getServers().then(setServers).catch(() => { });
        getStations(serverCode).then(postData => {
            setPosts(postData);
            const steamIds = postData.map(post => post.DispatchedBy?.[0]?.SteamId).filter((steamId): steamId is Exclude<typeof steamId, undefined> => steamId !== undefined);;
            Promise.all(steamIds.map(getPlayer)).then(setPlayers).catch(() => { });
        }).catch(() => { });
    }, [serverCode]);

    React.useEffect(() => {
        setSubNavigationItems(getPreviousAndNextServer({
            servers,
            currentServer: serverCode,
            text: {
                previousLabel: t("SELECTMENU_nav_previous_server") || '',
                nextLabel: t("SELECTMENU_nav_next_server") || '',
                currentLabel: t("SELECTMENU_nav_current_server") || '',
            }
        }));
    }, [servers, serverCode, t]);

    React.useEffect(() => {
        if (searchPostInput) {
            setPostFilter(posts?.filter((post) => normalizer(post.Name).includes(normalizer(searchPostInput))));
        } else {
            setPostFilter(posts);
        }
    }, [posts, searchPostInput]);

    return <SelectMenuLayout
        title={t("SELECTMENU_post_select")}
        isWebpSupported={isWebpSupported}
        navNextItem={subNavigationItems?.navNextItem}
        navCurrentItem={subNavigationItems?.navCurrentItem}
        navPreviousItem={subNavigationItems?.navPreviousItem}
        serverCode={serverCode}
    >
        {
            !posts
                ? <Spinner size="xl" />
                : <>
                    <div className="w-3/4 max-w-[600px]">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <svg aria-hidden="true" className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <input value={searchPostInput} onChange={(e) => setSearchPostInput(e.target.value)} type="search" id="search" className="block w-full p-4 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search..." required />
                        </div>
                        <br />
                    </div>
                    <div className="w-4/4 max-w-screen -my-3">&nbsp;</div>
                    <div className="flex flex-wrap justify-center pt-4">
                        {postFilter?.toSorted((post1, post2) => sorter.compare(post1.Name, post2.Name)).map((post) => (
                            <PostCard key={post.Name} post={post} isWebpSupported={isWebpSupported} controllingPlayer={players?.find(player => player.steamid === post.DispatchedBy?.[0]?.SteamId)} />
                        ))}
                    </div>
                </>
        }
    </SelectMenuLayout>;
}

export default PostSelect;