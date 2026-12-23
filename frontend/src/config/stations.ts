import { Dictionary, NumericDictionary } from "lodash";
import _keyBy from "lodash/keyBy";
import { StationId } from "../enums/stationId";

export type StationConfig = {
    id: string,
    srName: string;
    trainPosRange: number;
    platformPosOverride?: [number, number];
    graphConfig?: {
        pre: string[],
        post: string[],
        final: string[] // N+1 post from what is displayed at the bottom to know if the train is going to KZ
    }
    secondaryPosts?: string[]
}

type StationNeighbors = {
    down?: Array<StationId>
    left?: Array<StationId>;
    right?: Array<StationId>;
    up?: Array<StationId>;
}

export const dispatchDirections: NumericDictionary<StationNeighbors> = {
    [StationId.katowice_zawodzie]: {
        left: [StationId.sosnowiec_gl__pzs_r52, StationId.katowice_szopienice_poludniowe],
        right: [StationId.katowice]
    },
    [StationId.sosnowiec_gl__pzs_r52]: {
        down: [StationId.sosnowiec_poludniowy],
        left: [StationId.katowice_zawodzie, StationId.katowice_szopienice_poludniowe],
        right: [StationId.sosnowiec_glowny]
    },
    [StationId.sosnowiec_glowny]: {
        down: [StationId.sosnowiec_poludniowy],
        left: [StationId.sosnowiec_gl__pzs_r52, StationId.katowice_szopienice_poludniowe],
        right: [StationId.bedzin]
    },
    [StationId.bedzin]: {
        left: [StationId.sosnowiec_glowny],
        right: [StationId.dabrowa_gornicza, StationId.bedzin_miasto]
    },
    [StationId.dabrowa_gornicza]: {
        left: [StationId.bedzin, StationId.bedzin_ksawera],
        right: [StationId.dabrowa_gornicza_zabkowice, StationId.dabrowa_gornicza_golonog]
    },
    [StationId.dabrowa_gornicza_zabkowice]: {
        up: [StationId.dabrowa_gornicza, StationId.dabrowa_gornicza_pogoria, StationId.dabrowa_gornicza_golonog],
        down: [StationId.dabrowa_gornicza_zabkowice_gtb],
        right: [StationId.dabrowa_gornicza_zabkowice_dza]
    },
    [StationId.dabrowa_gornicza_zabkowice_dza]: {
        left: [StationId.dabrowa_gornicza_zabkowice],
        right: [StationId.lazy_lc, StationId.dabrowa_gornicza_sikorka, StationId.chruszczobrod, StationId.wiesiolka]
    },
    [StationId.dabrowa_gornicza_zabkowice_gtb]: {
        left: [StationId.dabrowa_gornicza_huta_katowice],
        right: [StationId.dabrowa_gornicza_zabkowice]
    },
    [StationId.lazy]: {
        left: [StationId.lazy_lc],
        right: [StationId.lazy_la, StationId.lazy_grupa_weglarkowa_lgw]
    },
    [StationId.lazy_la]: {
        left: [StationId.lazy],
        right: [StationId.zawiercie],
    },
    [StationId.lazy_lc]: {
        left: [StationId.lazy],
        right: [StationId.dabrowa_gornicza_zabkowice, StationId.dabrowa_gornicza_zabkowice_dza, StationId.przemiarki, StationId.wiesiolka]
    },
    [StationId.zawiercie]: {
        left: [StationId.lazy_la],
        right: [StationId.myszkow, StationId.gora_wlodowska, StationId.zawiercie_borowe_pole]
    },
    [StationId.gora_wlodowska]: {
        left: [StationId.zawiercie],
        right: [StationId.psary]
    },
    [StationId.psary]: {
        down: [StationId.starzyny],
        left: [StationId.gora_wlodowska],
        right: [StationId.knapowka]
    },
    [StationId.knapowka]: {
        down: [StationId.czarnca],
        left: [StationId.psary],
        right: [StationId.wloszczowa_polnoc]
    },
    [StationId.wloszczowa_polnoc]: {
        left: [StationId.knapowka],
        right: [StationId.olszamowice],
        up: [StationId.zelislawice]
    },
    [StationId.olszamowice]: {
        left: [StationId.pilichowice],
        right: [StationId.wloszczowa_polnoc]
    },
    [StationId.pilichowice]: {
        left: [StationId.opoczno_poludnie],
        right: [StationId.olszamowice]
    },
    [StationId.opoczno_poludnie]: {
        left: [StationId.pilichowice],
        right: [StationId.idzikowice]
    },
    [StationId.idzikowice]: {
        down: [StationId.radzice],
        left: [StationId.opoczno_poludnie],
        right: [StationId.strzalki],
        up: [StationId.radzice_pzs_r31],
    },
    [StationId.grodzisk_mazowiecki]: {
        left: [StationId.pruszkow, StationId.milanowek],
        right: [StationId.zyrardow, StationId.korytow]
    },
    [StationId.sosnowiec_poludniowy]: {
        left: [StationId.sosnowiec_glowny],
        right: [StationId.sosnowiec_dandowka],
        down: [StationId.sosnowiec_gl__pzs_r52]
    },
    [StationId.dabrowa_gornicza_wschodnia]: {
        left: [StationId.dabrowa_gornicza_strzemieszyce, StationId.dorota],
        right: [StationId.slawkow, StationId.koziol]
    },
    [StationId.dorota]: {
        left: [StationId.juliusz, StationId.sosnowiec_maczki],
        right: [StationId.dabrowa_gornicza_wschodnia, StationId.dabrowa_gornicza_poludniowa]
    },
    [StationId.korytow]: {
        left: [StationId.szeligi],
        right: [StationId.grodzisk_mazowiecki]
    },
    [StationId.szeligi]: {
        left: [StationId.biala_rawska],
        right: [StationId.korytow]
    },
    [StationId.biala_rawska]: {
        left: [StationId.strzalki],
        right: [StationId.szeligi]
    },
    [StationId.strzalki]: {
        left: [StationId.idzikowice],
        right: [StationId.biala_rawska]
    },
    [StationId.juliusz]: {
        left: [StationId.sosnowiec_dandowka],
        right: [StationId.dorota]
    },
    [StationId.katowice]: {
        left: [StationId.brynow, StationId.katowice_tow__ktc, StationId.katowice_zaleze],
        right: [StationId.katowice_zawodzie]
    },
    [StationId.slawkow]: {
        left: [StationId.bukowno, StationId.bukowno_przymiarki],
        right: [StationId.dabrowa_gornicza_wschodnia]
    },
    [StationId.dabrowa_gornicza_huta_katowice]: {
        left: [StationId.dabrowa_gornicza_strzemieszyce, StationId.dabrowa_gornicza_poludniowa],
        right: [StationId.dabrowa_gornicza_zabkowice, StationId.dabrowa_gornicza_zabkowice_gtb],
    },
    [StationId.sosnowiec_kazimierz]: {
        left: [StationId.dabrowa_gornicza_strzemieszyce],
        right: [StationId.sosnowiec_maczki, StationId.sosnowiec_dandowka, StationId.sosnowiec_kazimierz_pzs_skz1, StationId.sosnowiec_kazimierz_pzs_skz2],
    },
    [StationId.bukowno]: {
        left: [StationId.slawkow, StationId.bukowno_przymiarki],
        right: [StationId.olkusz],
    },
    [StationId.tunel]: {
        left: [StationId.kozlow],
        right: [StationId.miechow, StationId.charsznica],
    },
    [StationId.kozlow]: {
        left: [StationId.tunel],
        right: [StationId.sprowa, StationId.sedziszow, StationId.klimontow],
    },
    [StationId.pruszkow]: {
        left: [StationId.warszawa_wlochy, StationId.jozefinow, StationId.piastow],
        right: [StationId.grodzisk_mazowiecki, StationId.parzniew],
    },
    [StationId.krakow_batowice]: {
        left: [StationId.dlubnia, StationId.raciborowice],
        right: [StationId.krakow_przedmiescie],
    },
    [StationId.krakow_przedmiescie]: {
        left: [StationId.krakow_batowice],
        right: [StationId.krakow_olsza, StationId.krakow_glowny, StationId.krakow_glowny_kga],
    },
    [StationId.miechow]: {
        left: [StationId.slomniki, StationId.kamienczyce],
        right: [StationId.tunel, StationId.dziadowki],
    },
    [StationId.niedzwiedz]: {
        left: [StationId.slomniki, StationId.slomniki_miasto],
        right: [StationId.zastow, StationId.goszcza],
    },
    [StationId.raciborowice]: {
        left: [StationId.zastow],
        right: [StationId.krakow_batowice, StationId.dlubnia],
    },
    [StationId.slomniki]: {
        left: [StationId.niedzwiedz, StationId.slomniki_miasto],
        right: [StationId.miechow, StationId.smrokow],
    },
    [StationId.zastow]: {
        left: [StationId.niedzwiedz, StationId.baranowka],
        right: [StationId.raciborowice],
    },
    [StationId.starzyny]: {
        left: [StationId.kozlow, StationId.sprowa],
        right: [StationId.koniecpol],
        down: [StationId.psary]
    },
    [StationId.sprowa]: {
        left: [StationId.kozlow],
        right: [StationId.starzyny]
    },
    [StationId.galkowek]: {
        left: [StationId.koluszki_pzs_r145, StationId.zakowice, StationId.zakowice_poludniowe],
        right: [StationId.lodz_olechow_loc, StationId.justynow, StationId.lodz_andrzejow]
    },
    [StationId.lodz_andrzejow]: {
        left: [StationId.bedon, StationId.justynow, StationId.galkowek],
        right: [StationId.lodz_widzew]
    },
    [StationId.koluszki]: {
        left: [StationId.rogow, StationId.wagry],
        right: [StationId.koluszki_pzs_r145, StationId.koluszki_pzs_r154],
        up: [StationId.slotwiny, StationId.zakowice_poludniowe]
    },
    [StationId.lodz_widzew]: {
        left: [StationId.lodz_chojny, StationId.lodz_widzew_pzs_r3, StationId.lodz_dabrowa_pbs, StationId.lodz_dabrowa, StationId.lodz_zarzew, StationId.lodz_marysin, StationId.lodz_stoki],
        right: [StationId.lodz_andrzejow, StationId.lodz_andrzejow_szosa]
    },
    [StationId.plycwia]: {
        left: [StationId.skierniewice_p_pzs, StationId.makow],
        right: [StationId.plycwia_gt],
    },
    [StationId.rogow]: {
        left: [StationId.wagry, StationId.koluszki],
        right: [StationId.plycwia_gt, StationId.przylek_duzy]
    },
    [StationId.skierniewice]: {
        left: [StationId.skierniewice_p_pzs, StationId.skierniewice_s_pzs],
        right: [StationId.skierniewice_m_pzs, StationId.skierniewice_gt_201_208]
    },
    [StationId.warszawa_wlochy]: {
        left: [StationId.jozefinow, StationId.warszawa_ursus_polnocny, StationId.warszawa_ursus],
        right: [StationId.warszawa_zachodnia],
        up: [StationId.warszawa_golabki]
    },
    [StationId.zakowice_poludniowe]: {
        left: [StationId.mikolajow],
        right: [StationId.galkowek],
        down: [StationId.koluszki, StationId.slotwiny]
    },
    [StationId.zyrardow]: {
        left: [StationId.radziwillow_mazowiecki, StationId.sucha_zyrardowska],
        right: [StationId.miedzyborow, StationId.grodzisk_mazowiecki],
    },
    [StationId.baby]: {
        left: [StationId.rokiciny, StationId.wolborka],
        right: [StationId.piotrkow_trybunalski, StationId.moszczenica]
    },
    [StationId.belchow]: {
        left: [StationId.sierakowice_skierniewickie, StationId.skierniewice_s_pzs],
        right: [StationId.lowicz_glowny_pzs_r12, StationId.bobrowniki]
    },
    [StationId.gajewniki]: {
        left: [StationId.borszewice],
        right: [StationId.zdunska_wola],
        up: [StationId.zdunska_wola_karsznice],
        down: [StationId.dionizow]
    },
    [StationId.glinnik]: {
        left: [StationId.strykow, StationId.swedow],
        right: [StationId.zgierz, StationId.glinnik_wies]
    },
    [StationId.glowno]: {
        left: [StationId.strykow, StationId.bratoszewice],
        right: [StationId.glowno_polnocne, StationId.domaniewice]
    },
    [StationId.lask]: {
        left: [StationId.pabianice, StationId.kolumna],
        right: [StationId.gajewniki, StationId.borszewice]
    },
    [StationId.lodz_lublinek]: {
        left: [StationId.pabianice, StationId.pabianice_polnocne],
        right: [StationId.retkinia, StationId.lodz_retkinia]
    },
    [StationId.lodz_chojny]: {
        left: [StationId.lodz_kaliska, StationId.lodz_kaliska_pzs_r219_r227, StationId.lodz_pabianicka],
        right: [StationId.lodz_widzew, StationId.lodz_dabrowa_pbs, StationId.lodz_dabrowa],
        down: [StationId.lodz_olechow_pzs_r3]
    },
    [StationId.lowicz_glowny]: {
        left: [StationId.lowicz_glowny_pzs_r24_r31],
        right: [StationId.jackowice],
        up: [StationId.lowicz_przedmiescie]
    },
    [StationId.lodz_kaliska]: {
        left: [StationId.lodz_zabieniec],
        right: [StationId.lodz_kaliska_pzs_r219_r227],
        down: [StationId.retkinia]
    },
    [StationId.lowicz_przedmiescie]: {
        left: [StationId.domaniewice, StationId.stare_grudze],
        right: [StationId.bednary],
        up: [StationId.lowicz_glowny]
    },
    [StationId.lodz_zabieniec]: {
        left: [StationId.lodz_kaliska],
        right: [StationId.zgierz, StationId.lodz_zabieniec_gt]
    },
    [StationId.pabianice]: {
        left: [StationId.lodz_lublinek, StationId.pabianice_polnocne],
        right: [StationId.lask, StationId.chechlo, StationId.dobron]
    },
    [StationId.rokiciny]: {
        left: [StationId.koluszki_pzs_r154, StationId.chrusty_nowe],
        right: [StationId.baby, StationId.laznow]
    },
    [StationId.retkinia]: {
        left: [StationId.lodz_lublinek, StationId.lodz_retkinia],
        right: [StationId.lodz_kaliska],
        down: [StationId.lodz_kaliska_pzs_r219_r227]
    },
    [StationId.witonia]: {
        left: [StationId.leczyca, StationId.gawrony],
        right: [StationId.kutno]
    },
    [StationId.zgierz]: {
        left: [StationId.lodz_zabieniec, StationId.lodz_zabieniec_gt, StationId.lodz_radogoszcz_zachod],
        right: [StationId.zgierz_rudunki, StationId.glinnik],
        up: [StationId.zgierz_polnoc, StationId.zgierz_jaracza],
        down: [StationId.lodz_marysin, StationId.lodz_radogoszcz_wschod]
    },
    [StationId.zgierz_polnoc]: {
        left: [StationId.zgierz, StationId.zgierz_jaracza],
        right: [StationId.zgierz_kontrewers]
    },
    [StationId.zdunska_wola]: {
        up: [StationId.zdunska_wola_karsznice],
        left: [StationId.gajewniki],
        down: [StationId.dionizow],
        right: [StationId.izabelow, StationId.sieradz]
    },
    [StationId.jozefinow]: {
        left: [StationId.warszawa_wlochy, StationId.warszawa_glowna_towarowa],
        right: [StationId.pruszkow]
    },
    [StationId.radziwillow_mazowiecki]: {
        left: [StationId.skierniewice_m_pzs, StationId.skierniewice_rawka],
        right: [StationId.zyrardow, StationId.jesionka]
    },
    [StationId.jackowice]: {
        left: [StationId.lowicz_glowny, StationId.niedzwiada_lowicka],
        right: [StationId.zosinow, StationId.zychlin],
    },
    [StationId.stara_wies]: {
        left: [StationId.kutno, StationId.skleczki],
        right: [StationId.zlotniki_kutnowskie, StationId.zychlin],
    },
    [StationId.adampol]: {
        left: [StationId.lublin_tatary_ltb, StationId.swidnik],
        right: [StationId.lublin_polnocny],
    },
    [StationId.chelm]: {
        left: [StationId.uherka, StationId.chelm_miasto],
        right: [StationId.chelm_wschodni],
    },
    [StationId.jaszczow]: {
        left: [StationId.minkowice, StationId.dominow],
        right: [StationId.trawniki, StationId.biskupice],
    },
    [StationId.lublin_glowny]: {
        left: [StationId.lublin_rury, StationId.lublin_rury_pzs_r12],
        up: [StationId.lublin_polnocny],
        down: [StationId.lublin_tatary_lta],
    },
    [StationId.minkowice]: {
        left: [StationId.swidnik, StationId.swidnik_wschod, StationId.swidnik_miasto],
        right: [StationId.podzamcze, StationId.jaszczow],
    },
    [StationId.motycz]: {
        left: [StationId.lublin_rury, StationId.stasin_polny, StationId.lublin_zachodni],
        right: [StationId.motycz_lesny, StationId.milocin_lubelski, StationId.sadurki],
    },
    [StationId.rejowiec]: {
        left: [StationId.rejowiec_zachodni],
        right: [StationId.zawadowka],
        down: [StationId.rejowiec_poludniowy],
    },
    [StationId.swidnik]: {
        left: [StationId.adampol],
        right: [StationId.swidnik_miasto, StationId.swidnik_wschod, StationId.minkowice],
        down: [StationId.lublin_tatary_ltb],
    },
    [StationId.trawniki]: {
        left: [StationId.jaszczow, StationId.biskupice],
        right: [StationId.wolka_kanska, StationId.kanie]
    },
    [StationId.naleczow]: {
        left: [StationId.sadurki, StationId.czeslawice],
        right: [StationId.lopatki, StationId.klementowice],
    },
    [StationId.pulawy]: {
        left: [StationId.pulawy_azoty, StationId.pulawy_chemia, StationId.pulawy_miasto],
        right: [StationId.konskowola, StationId.klementowice],
    },
    [StationId.pulawy_azoty]: {
        left: [StationId.golab, StationId.zarzeka],
        right: [StationId.pulawy_chemia, StationId.pulawy_miasto, StationId.pulawy],
    },
    [StationId.zawadowka]: {
        left: [StationId.uherka, StationId.chelm_miasto],
        right: [StationId.rejowiec],
    }
}

export const postConfig: Dictionary<StationConfig> = {
    GW: {
        id: "GW",
        srName: "Góra Włodowska",
        trainPosRange: 0.5,
        platformPosOverride: [19.470318, 50.584134],
        graphConfig: {
            pre: ["LZ_LC", "ZA"],
            post: ["PS", "KN"],
            final: ["WP"]
        }
    },
    PS: {
        id: "PS",
        srName: "Psary",
        trainPosRange: 0.5,
        platformPosOverride: [19.820087, 50.735068],
        graphConfig: {
            pre: ["ZA", "GW"],
            post: ["KN", "WP"],
            final: ["OZ"]
        }
    },
    KN: {
        id: "KN",
        srName: "Knapówka",
        trainPosRange: 0.5,
        platformPosOverride: [19.904915, 50.800141],
        graphConfig: {
            pre: ["GW", "PS"],
            post: ["WP", "OZ"],
            final: ["PI"]
        }
    },
    WP: {
        id: "WP",
        srName: "Włoszczowa Północ",
        trainPosRange: 0.5,
        platformPosOverride: [19.945774, 50.856198],
        graphConfig: {
            pre: ["PS", "KN"],
            post: ["OZ", "PI"],
            final: ["OP_PO"]
        }
    },
    OZ: {
        id: "OZ",
        srName: "Olszamowice", // TODO: Missing data
        trainPosRange: 0.5,
        platformPosOverride: [20.064510, 51.095555],
        graphConfig: {
            pre: ["KN", "WP"],
            post: ["PI", "OP_PO"],
            final: ["IDZ"]
        }

    },
    PI: {
        id: "PI",
        srName: "Pilichowice", // TODO: Missing data
        trainPosRange: 0.5,
        platformPosOverride: [20.121068, 51.254694],
        graphConfig: {
            pre: ["KN", "WP", "OZ"],
            post: ["OP_PO", "IDZ"],
            final: ["ST"]
        }
    },
    KZ: {
        id: "KZ",
        srName: "Katowice Zawodzie",
        trainPosRange: 0.5,
        platformPosOverride: [19.057551, 50.257280],
        graphConfig: {
            post: [],
            pre: ["DG", "B", "SG"],
            final: ["KO"]
        }
    },
    SG: {
        id: "SG",
        srName: "Sosnowiec Główny",
        trainPosRange: 1,
        platformPosOverride: [19.127083, 50.279388],
        graphConfig: {
            pre: ["LZ_LC", "DG", "B"],
            post: ["KZ"],
            final: []
        },
        secondaryPosts: ["SG_R52"]
    },
    SG_R52: {
        id: "SG_R52",
        srName: "Sosnowiec Gł. pzs R52",
        trainPosRange: 1,
        platformPosOverride: [19.114761, 50.272224]
    },
    SG_PO: {
        id: "SG_PO",
        srName: "Sosnowiec Południowy",
        trainPosRange: 0.5,
        platformPosOverride: [19.125598, 50.269550],
        graphConfig: {
            pre: ["KZ", "SG"],
            post: ["DG_WZ"],
            final: []
        },
    },
    SG_DK: {
        id: "SG_DK",
        srName: "Sosnowiec Dańdówka",
        trainPosRange: 0.5,
        platformPosOverride: [19.177154, 50.266830],
        graphConfig: {
            pre: ["KZ", "SG_PO"],
            post: ["JU", "DOR"],
            final: []
        }
    },
    SG_POR: {
        id: "SG_POR",
        srName: "Sosnowiec Porąbka",
        trainPosRange: 0.5,
        platformPosOverride: [19.226053, 50.277019],

    },
    SG_KAZ: {
        id: "SG_KAZ",
        srName: "Sosnowiec Kazimierz",
        trainPosRange: 0.5,
        platformPosOverride: [19.231430, 50.288483],
        graphConfig: {
            pre: ["DG_ST"],
            post: ["DOR"],
            final: []
        }
    },
    B: {
        id: "B",
        srName: "Będzin",
        trainPosRange: 0.5,
        platformPosOverride: [19.141858, 50.308533],
        graphConfig: {
            pre: ["LZ_LC", "DG"],
            post: ["SG", "KZ"],
            final: []
        }
    },
    LZ_LC: {
        id: "LZ_LC",
        srName: "Łazy Łc",
        platformPosOverride: [19.362862, 50.416436],
        trainPosRange: 0.5,
        graphConfig: {
            pre: ["GW", "ZA"],
            post: ["DG", "B"],
            final: []
        }
    },
    LZ_LB: {
        id: "LZ_LB",
        srName: "Łazy",
        trainPosRange: 0.5,
        platformPosOverride: [19.391998, 50.430172],
        graphConfig: {
            pre: ["LZ_LC"],
            post: ["LZ_LA"],
            final: [],
        },
    },
    LZ_LA: {
        id: "LZ_LA",
        srName: "Łazy Ła",
        trainPosRange: 0.5,
        platformPosOverride: [19.420255, 50.453892],
        graphConfig: {
            pre: ["LZ_LB"],
            post: ["ZA"],
            final: [],
        },
    },
    OP_PO: {
        id: "OP_PO",
        srName: "Opoczno Południe",
        trainPosRange: 0.5,
        platformPosOverride: [20.232192, 51.358965],
        graphConfig: {
            pre: ["WP", "OZ", "PI"],
            post: ["IDZ"],
            final: ["ST"]
        }
    },
    MY: {
        id: "MY",
        srName: "Myszków",
        trainPosRange: 0.5,
        platformPosOverride: [19.327265, 50.564696]
    },
    MY_MR: {
        id: "MY_MR",
        srName: "Myszków Mrzygłód",
        trainPosRange: 0.5,
        platformPosOverride: [19.377319, 50.543482]
    },
    ZA_BO_PO: {
        id: "ZA_BO_PO",
        srName: "Zawiercie Borowe Pole",
        trainPosRange: 0.5,
        platformPosOverride: [19.398674, 50.511076]
    },
    ZA: {
        id: "ZA",
        srName: "Zawiercie",
        trainPosRange: 0.5,
        platformPosOverride: [19.423131, 50.481001],
        graphConfig: {
            pre: ["PS", "GW"],
            post: ["LZ_LC", "DG"],
            final: ["B"]
        }
    },
    WI: {
        id: "WI",
        srName: "Wiesiółka",
        trainPosRange: 0.5,
        platformPosOverride: [19.349172, 50.414688]
    },
    CZ: {
        id: "CZ",
        srName: "Chruszczobród",
        trainPosRange: 0.5,
        platformPosOverride: [19.329007, 50.400345]
    },
    DG: {
        id: "DG",
        srName: "Dąbrowa Górnicza",
        trainPosRange: 0.5,
        platformPosOverride: [19.184696, 50.330386],
        graphConfig: {
            pre: ["ZA", "LZ_LC"],
            post: ["B", "SG"],
            final: ["KZ"]
        }
    },
    DG_SI: {
        id: "DG_SI",
        srName: "Dąbrowa Górnicza Sikorka",
        trainPosRange: 0.5,
        platformPosOverride: [19.299095, 50.388950]
    },
    DG_ZA: {
        id: "DG_ZA",
        srName: "Dąbrowa Górnicza Ząbkowice",
        trainPosRange: 0.5,
        platformPosOverride: [19.264612, 50.366385]
    },
    DG_DZA: {
        id: "DG_DZA",
        srName: "Dąbrowa Górnicza Ząbkowice DZA",
        trainPosRange: 0.5,
        platformPosOverride: [19.272576, 50.375841]
    },
    DG_DZA_R47: {
        id: "DG_DZA_R47",
        srName: "Dąbrowa Górn. Ząbkowice DZA R.4/7",
        trainPosRange: 0.5,
        platformPosOverride: [19.272576, 50.375841]
    },
    DG_PO: {
        id: "DG_PO",
        srName: "Dąbrowa Górnicza Pogoria",
        trainPosRange: 0.5,
        platformPosOverride: [19.240848, 50.350499]
    },
    DG_GO: {
        id: "DG_GO",
        srName: "Dąbrowa Górnicza Gołonóg",
        trainPosRange: 0.5,
        platformPosOverride: [19.225709, 50.343768]
    },
    DG_WZ: {
        id: "DG_WZ",
        srName: "Dąbrowa Górnicza Wschodnia",
        trainPosRange: 0.5,
        platformPosOverride: [19.310332, 50.303395],
        graphConfig: {
            pre: ["JU", "DOR"],
            post: ["BK", "OK"],
            final: []
        }
    },
    DOR: {
        id: "DOR",
        srName: "Dorota",
        trainPosRange: 0.5,
        platformPosOverride: [19.282166, 50.285434],
        graphConfig: {
            pre: ["SG_DK", "JU"],
            post: ["DG_WZ", "BK"],
            final: [],
        }
    },
    DG_ST: {
        id: "DG_ST",
        srName: "Dąbrowa Górnicza Strzemieszyce",
        trainPosRange: 0.5,
        platformPosOverride: [19.268989, 50.311620]
    },
    BZ_KS: {
        id: "BZ_KS",
        srName: "Będzin Ksawera",
        trainPosRange: 0.5,
        platformPosOverride: [19.157925, 50.330515]
    },
    BZ_MI: {
        id: "BZ_MI",
        srName: "Będzin Miasto",
        trainPosRange: 0.5,
        platformPosOverride: [19.135523, 50.319178]
    },
    KSP: {
        id: "KSP",
        srName: "Katowice Szopienice Południowe",
        trainPosRange: 0.5,
        platformPosOverride: [19.092237, 50.258875]
    },
    KO: {
        id: "KO",
        srName: "Katowice",
        trainPosRange: 0.5,
        platformPosOverride: [19.017109, 50.257589]
    },
    CZ_R19: {
        id: "CZ_R19",
        srName: "Czarnca R19",
        trainPosRange: 0.5,
        platformPosOverride: [19.944717, 50.823259]
    },
    STZ: {
        id: "STZ",
        srName: "Starzyny",
        trainPosRange: 0.5,
        platformPosOverride: [19.813349, 50.694149]
    },
    IDZ: {
        id: "IDZ",
        srName: "Idzikowice",
        trainPosRange: 1,
        platformPosOverride: [20.316125, 51.449722],
        graphConfig: {
            pre: ["PI", "OP_PO"],
            post: ["ST", "BR"],
            final: []
        }
    },
    ST: {
        id: "ST",
        srName: "Strzałki",
        trainPosRange: 1,
        platformPosOverride: [20.406687, 51.642870],
        graphConfig: {
            pre: ["OP_PO", "IDZ"],
            post: ["BR", "SZE"],
            final: []
        }
    },
    BR: {
        id: "BR",
        srName: "Biała Rawska",
        trainPosRange: 1,
        platformPosOverride: [20.439459, 51.794781],
        graphConfig: {
            pre: ["IDZ", "ST"],
            post: ["SZE", "KOR"],
            final: [],
        }
    },
    SZE: {
        id: "SZE",
        srName: "Szeligi",
        trainPosRange: 1,
        platformPosOverride: [20.457199, 51.942969],
        graphConfig: {
            pre: ["ST", "BR"],
            post: ["KOR", "GRO_MAZ"],
            final: []
        }
    },
    JKT: {
        id: "JKT",
        srName: "Jaktorów",
        trainPosRange: 1,
        platformPosOverride: [20.552015, 52.086808]
    },
    GRO_MAZ: {
        id: "GRO_MAZ",
        srName: "Grodzisk Mazowiecki",
        trainPosRange: 0.5,
        platformPosOverride: [20.6231492, 52.1101932],
        graphConfig: {
            pre: ["SZE", "KOR"],
            post: ["PRSZ", "WW"],
            final: []
        }
    },
    MIL: {
        id: "MIL",
        srName: "Milanówek",
        trainPosRange: 0.5,
        platformPosOverride: [20.667040, 52.124888]
    },
    BRW: {
        id: "BRW",
        srName: "Brwinów",
        trainPosRange: 0.5,
        platformPosOverride: [20.718540, 52.141705]
    },
    PARZ: {
        id: "PARZ",
        srName: "Parzniew",
        trainPosRange: 0.5,
        platformPosOverride: [20.763801, 52.157024]
    },
    KOR: {
        id: "KOR",
        srName: "Korytów",
        trainPosRange: 0.5,
        platformPosOverride: [20.495777, 52.022659],
        graphConfig: {
            pre: ["BR", "SZE"],
            post: ["GRO_MAZ", "PRSZ"],
            final: []
        }
    },
    PRSZ: {
        id: "PRSZ",
        srName: "Pruszków",
        trainPosRange: 0.5,
        platformPosOverride: [20.798650, 52.168203],
        graphConfig: {
            pre: ["KOR", "GRO_MAZ"],
            post: [],
            final: ["WW"]
        }
    },
    PIA: {
        id: "PIA",
        srName: "Piastów",
        trainPosRange: 0.5,
        platformPosOverride: [20.842270, 52.182860]
    },
    WUN: {
        id: "WUN",
        srName: "Warszawa Ursus-Niedźwiadek",
        trainPosRange: 0.5,
        platformPosOverride: [20.863622, 52.191785]
    },
    WW: {
        id: "WW",
        srName: "Warszawa Włochy",
        trainPosRange: 0.5,
        platformPosOverride: [20.913925, 52.206410]
    },
    WZ: {
        id: "WZ",
        srName: "Warszawa Zachodnia",
        trainPosRange: 0.5,
        platformPosOverride: [20.963415, 52.219911]
    },
    WC: {
        id: "WC",
        srName: "Warszawa Centralna",
        trainPosRange: 1,
        platformPosOverride: [20.995669, 52.228060]
    },
    SLK: {
        id: "SLK",
        srName: "Sławków",
        trainPosRange: 0.5,
        platformPosOverride: [19.363855, 50.296788]
    },
    BP: {
        id: "BP",
        srName: "Bukowno Przymiarki",
        trainPosRange: 0.5,
        platformPosOverride: [19.408940, 50.275443]
    },
    BK: {
        id: "BK",
        srName: "Bukowno",
        trainPosRange: 0.5,
        platformPosOverride: [19.458295, 50.263935],
        graphConfig: {
            pre: ["SLK"],
            post: ["OK"],
            final: []
        }
    },
    OK: {
        id: "OK",
        srName: "Olkusz",
        trainPosRange: 0.5,
        platformPosOverride: [19.575538, 50.273849]
    },
    JO: {
        id: "JO",
        srName: "Jaroszowiec Olkuski",
        trainPosRange: 0.5,
        platformPosOverride: [19.621830, 50.346223]
    },
    CO: {
        id: "CO",
        srName: "Chrząstowice Olkuskie",
        trainPosRange: 0.5,
        platformPosOverride: [19.681068, 50.343378]
    },
    WB: {
        id: "WB",
        srName: "Wolbrom",
        trainPosRange: 0.5,
        platformPosOverride: [19.762643, 50.377749]
    },
    JZ: {
        id: "JZ",
        srName: "Jeżówka",
        trainPosRange: 0.5,
        platformPosOverride: [19.814474, 50.400137]
    },
    GJ: {
        id: "GJ",
        srName: "Gajówka",
        trainPosRange: 0.5,
        platformPosOverride: [19.873404, 50.400362]
    },
    CH: {
        id: "CH",
        srName: "Charsznica",
        trainPosRange: 0.5,
        platformPosOverride: [19.945038, 50.400941]
    },
    TN: {
        id: "TN",
        srName: "Tunel",
        trainPosRange: 0.5,
        platformPosOverride: [19.991247, 50.433672],
        graphConfig: {
            pre: ["KOZ"],
            post: ["CH"],
            final: []
        },
    },
    KOZ: {
        id: "KOZ",
        srName: "Kozłów",
        trainPosRange: 0.5,
        platformPosOverride: [20.012298, 50.474814],
        graphConfig: {
            pre: ["TN"],
            post: ["SDZ"],
            final: []
        }
    },
    KLI: {
        id: "KLI",
        srName: "Klimontów",
        trainPosRange: 0.5,
        platformPosOverride: [20.031910, 50.526795]
    },
    SDZ: {
        id: "SDZ",
        srName: "Sędziszów",
        trainPosRange: 0.5,
        platformPosOverride: [20.058531, 50.568298]
    },
    R19_WP14: {
        id: "R19_WP14",
        srName: "Line R19",
        trainPosRange: 0.1,
        platformPosOverride: [19.936579, 50.545345]
    },
    RDZ_P31: {
        id: "RDZ_P31",
        srName: "Radzice PZS R31",
        trainPosRange: 0.5,
        platformPosOverride: [20.338202, 51.483653]
    },
    RDZ_R12: {
        id: "RDZ_R12",
        srName: "Radzice R12",
        trainPosRange: 0.5,
        platformPosOverride: [20.340260, 51.482987]
    },
    ZEL_R6: {
        id: "ZEL_R6",
        srName: "Żelisławice R.6",
        trainPosRange: 0.5,
        platformPosOverride: [19.859630, 50.804040]
    },
    PRZ: {
        id: "PRZ",
        srName: "Przemiarki",
        trainPosRange: 0.5,
        platformPosOverride: [19.340207, 50.385943]
    },
    DG_T_R5: {
        id: "DG_T_R5",
        srName: "Dąbrowa Górnicza Towarowa DTA R5",
        trainPosRange: 0.5,
        platformPosOverride: [19.377485, 50.329225]
    },
    KOZI: {
        id: "KOZI",
        srName: "Kozioł",
        trainPosRange: 0.5,
        platformPosOverride: [19.382807, 50.308508]
    },
    KOZI_R12: {
        id: "KOZI_R12",
        srName: "Kozioł R12",
        trainPosRange: 0.5,
        platformPosOverride: [19.358590, 50.299019]
    },
    JU: {
        id: "JU",
        srName: "Juliusz",
        trainPosRange: 0.5,
        platformPosOverride: [19.225059, 50.272341],
        graphConfig: {
            pre: ["KZ", "SG_PO"],
            post: ["DOR", "DG_WZ"],
            final: [],
        }
    },
    SZA: {
        id: "SZA",
        srName: "Szabelnia",
        trainPosRange: 0.5,
        platformPosOverride: [19.110300, 50.259170]
    },
    SOM: {
        id: "SOM",
        srName: "Sosnowiec Maczki",
        trainPosRange: 0.5,
        platformPosOverride: [19.270203, 50.261328]
    },
    DGHK: {
        id: "DGHK",
        srName: "Dąbrowa Górnicza Huta Katowice",
        trainPosRange: 0.5,
        platformPosOverride: [19.259529, 50.335830],
        graphConfig: {
            pre: ["DG_ST"],
            post: ["SOM"],
            final: [],
        }
    },
    BT: {
        id: "BT",
        srName: "Kraków Batowice",
        trainPosRange: 0.5,
        platformPosOverride: [19.995512, 50.107583]
    },
    KPM: {
        id: "KPM",
        srName: "Kraków Przedmieście",
        trainPosRange: 0.5,
        platformPosOverride: [19.950491, 50.085835]
    },
    MI: {
        id: "MI",
        srName: "Miechów",
        trainPosRange: 0.5,
        platformPosOverride: [20.010915, 50.354104]
    },
    ND: {
        id: "ND",
        srName: "Niedźwiedź",
        trainPosRange: 0.5,
        platformPosOverride: [20.080913, 50.204321]
    },
    RC: {
        id: "RC",
        srName: "Raciborowice",
        trainPosRange: 0.5,
        platformPosOverride: [20.028362, 50.110835]
    },
    SM: {
        id: "SM",
        srName: "Słomniki",
        trainPosRange: 0.5,
        platformPosOverride: [20.064118, 50.248487]
    },
    ZS: {
        id: "ZS",
        srName: "Zastów",
        trainPosRange: 0.5,
        platformPosOverride: [20.068938, 50.123658]
    },
    STR: {
        id: "STR",
        srName: "Starzyny",
        trainPosRange: 0.5,
        platformPosOverride: [19.808223, 50.699062]
    },
    ZR: {
        id: "ZR",
        srName: "Żyrardów",
        trainPosRange: 0.5,
        platformPosOverride: [20.449687, 52.052713]
    },
    SK: {
        id: "SK",
        srName: "Skierniewice",
        trainPosRange: 0.5,
        platformPosOverride: [20.151522, 51.967741]
    },
    PL: {
        id: "PL",
        srName: "Płyćwia",
        trainPosRange: 0.5,
        platformPosOverride: [20.002163, 51.916689]
    },
    RG: {
        id: "RG",
        srName: "Rogów",
        trainPosRange: 0.5,
        platformPosOverride: [19.886288, 51.818258]
    },
    KOL: {
        id: "KOL",
        srName: "Koluszki",
        trainPosRange: 0.5,
        platformPosOverride: [19.818625, 51.743419]
    },
    ZP: {
        id: "ZP",
        srName: "Żakowice Południowe",
        trainPosRange: 0.5,
        platformPosOverride: [19.789771, 51.729455]
    },
    G: {
        id: "G",
        srName: "Gałkówek",
        trainPosRange: 0.5,
        platformPosOverride: [19.731778, 51.729788]
    },
    LW: {
        id: "LW",
        srName: "Łódź Widzew",
        trainPosRange: 0.5,
        platformPosOverride: [19.543928, 51.763177]
    },
    AL: {
        id: "AL",
        srName: "Adampol",
        trainPosRange: 0.5,
        platformPosOverride: [22.650822, 51.241660]
    },
    CM: {
        id: "CM",
        srName: "Chełm",
        trainPosRange: 0.5,
        platformPosOverride: [23.493963, 51.141353]
    },
    DB: {
        id: "DB",
        srName: "Dęblin",
        trainPosRange: 0.5,
        platformPosOverride: [21.835129, 51.577577]
    },
    JW: {
        id: "JW",
        srName: "Jaszczów",
        trainPosRange: 0.5,
        platformPosOverride: [22.910647, 51.202264]
    },
    LBG: {
        id: "LBG",
        srName: "Lublin Główny",
        trainPosRange: 0.5,
        platformPosOverride: [22.569033, 51.231323]
    },
    MN: {
        id: "MN",
        srName: "Minkowice",
        trainPosRange: 0.5,
        platformPosOverride: [22.764279, 51.217303]
    },
    MO: {
        id: "MO",
        srName: "Motycz",
        trainPosRange: 0.5,
        platformPosOverride: [22.424109, 51.221363]
    },
    NA: {
        id: "NA",
        srName: "Nałęczów",
        trainPosRange: 0.5,
        platformPosOverride: [22.213004, 51.318086]
    },
    PU: {
        id: "PU",
        srName: "Puławy",
        trainPosRange: 0.5,
        platformPosOverride: [22.012235, 51.410010]
    },
    PUA: {
        id: "PUA",
        srName: "Puławy Azoty",
        trainPosRange: 0.5,
        platformPosOverride: [21.949452, 51.474639]
    },
    RW: {
        id: "RW",
        srName: "Rejowiec",
        trainPosRange: 0.5,
        platformPosOverride: [23.239066, 51.117566]
    },
    SN: {
        id: "SN",
        srName: "Świdnik",
        trainPosRange: 0.5,
        platformPosOverride: [22.694847, 51.223839]
    },
    T: {
        id: "T",
        srName: "Trawniki",
        trainPosRange: 0.5,
        platformPosOverride: [22.993501, 51.135990]
    },
    Z: {
        id: "Z",
        srName: "Zawadówka",
        trainPosRange: 0.5,
        platformPosOverride: [23.354759, 51.124240]
    },
    BA: {
        id: "BA",
        srName: "Baby",
        trainPosRange: 0.5,
        platformPosOverride: [19.716471, 51.536667]
    },
    BE: {
        id: "BE",
        srName: "Bełchów",
        trainPosRange: 0.5,
        platformPosOverride: [20.033494, 52.026046]
    },
    GA: {
        id: "GA",
        srName: "Gajewniki",
        trainPosRange: 0.5,
        platformPosOverride: [18.983129, 51.612811]
    },
    GL: {
        id: "GL",
        srName: "Glinnik",
        trainPosRange: 0.5,
        platformPosOverride: [19.497122, 51.886951]
    },
    GN: {
        id: "GN",
        srName: "Głowno",
        trainPosRange: 0.5,
        platformPosOverride: [19.702869, 51.961327]
    },
    JC: {
        id: "JC",
        srName: "Jackowice",
        trainPosRange: 0.5,
        platformPosOverride: [19.794805, 52.157144]
    },
    LA: {
        id: "LA",
        srName: "Łask",
        trainPosRange: 0.5,
        platformPosOverride: [19.108786, 51.604103]
    },
    LCH: {
        id: "LCH",
        srName: "Łódź Chojny",
        trainPosRange: 0.5,
        platformPosOverride: [19.484583, 51.726508]
    },
    LK: {
        id: "LK",
        srName: "Łódź Kaliska",
        trainPosRange: 0.5,
        platformPosOverride: [19.429698, 51.757934]
    },
    LB: {
        id: "LB",
        srName: "Łódź Lublinek",
        trainPosRange: 0.5,
        platformPosOverride: [19.359258, 51.720995]
    },
    LG: {
        id: "LG",
        srName: "Łowicz Główny",
        trainPosRange: 0.5,
        platformPosOverride: [19.954795, 52.105326]
    },
    LP: {
        id: "LP",
        srName: "Łowicz Przedmieście",
        trainPosRange: 0.5,
        platformPosOverride: [19.946855, 52.092971]
    },
    PA: {
        id: "PA",
        srName: "Pabianice",
        trainPosRange: 0.5,
        platformPosOverride: [19.324884, 51.660808]
    },
    RT: {
        id: "RT",
        srName: "Retkinia",
        trainPosRange: 0.5,
        platformPosOverride: [19.406660, 51.740345]
    },
    RO: {
        id: "RO",
        srName: "Rokiciny",
        trainPosRange: 0.5,
        platformPosOverride: [19.780540, 51.667281]
    },
    SW: {
        id: "SW",
        srName: "Stara Wieś",
        trainPosRange: 0.5,
        platformPosOverride: [19.426969, 52.227909]
    },
    WT: {
        id: "WT",
        srName: "Witonia",
        trainPosRange: 0.5,
        platformPosOverride: [19.276756, 52.156908]
    },
    ZW: {
        id: "ZW",
        srName: "Zduńska Wola",
        trainPosRange: 0.5,
        platformPosOverride: [18.947045, 51.611382]
    },
    ZG: {
        id: "ZG",
        srName: "Zgierz",
        trainPosRange: 0.5,
        platformPosOverride: [19.425538, 51.849330]
    },
    ZGP: {
        id: "ZGP",
        srName: "Zgierz Północ",
        trainPosRange: 0.5,
        platformPosOverride: [19.384474, 51.869032]
    },
}

export const postToInternalIds = _keyBy(Object.values(postConfig).map((pc) => ({
    id: pc.id,
    srId: encodeURIComponent(pc.srName)
})), 'srId');
