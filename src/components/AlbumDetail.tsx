import { type FC, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './AlbumDetail.css';

const AlbumDetail: FC = () => {
    const { albumId } = useParams();
    const [activeSong, setActiveSong] = useState(0);

    // Database containing A-Reece's Decrypted Scripts
    const database: any = {
        // 2025: LATEST SYSTEM ENTRY
        "SYS-2025": {
            title: "BUSINESS AS USUAL",
            spotifyId: "6OqZbsm8shmyhkFkC0W2Tg",
            version: "LOG_v2.025",
            songs: [
                {
                    title: "SUNDAE'S INTRO",
                    duration: "01:54",
                    breakdown: "System initiation. The calm before the lyrical storm, setting the tone for the BAU protocol."
                },
                {
                    title: "SO MUCH",
                    feat: ["Kwazi M"],
                    duration: "03:09",
                    breakdown: "High-bandwidth lyricism. Exploring the weight of expectations within the music simulation."
                },
                {
                    title: "SOLO INTERLUDE",
                    duration: "01:03",
                    breakdown: "A brief pause in the data stream. Internal reflections on the independent path."
                },
                {
                    title: "SOLO",
                    duration: "02:52",
                    breakdown: "Independence confirmed. A sonic statement on operating without the major label firewall."
                },
                {
                    title: "LOSSES",
                    duration: "02:18",
                    breakdown: "Error log analysis. Calculating the price of success and the friends lost to the game's glitches."
                },
                {
                    title: "SCENTED CANDLES / WELL DONE, DADA",
                    duration: "04:26",
                    breakdown: "A dual-process track. Balancing personal peace with the legacy of the bloodline."
                },
                {
                    title: "IDGAF",
                    feat: ["K.Keed", "Jay Jody"],
                    duration: "03:30",
                    breakdown: "Security protocol: Enabled. A collaborative strike against industry opinions and interference."
                },
                {
                    title: "SWEATSHOP FREESTYLE (BONUS)",
                    duration: "02:22",
                    breakdown: "Raw data dump. A display of work ethic and pure frequency control from the lab."
                },
                {
                    title: "FILET MIGNON",
                    feat: ["KID KAYD"],
                    duration: "02:45",
                    breakdown: "The high-end finish. Superior tastes and sharp delivery as the final log entry."
                }
            ]
        },

        "KTK-2024": {
            title: "KILL THE KING: THE MIXTAPE",
            spotifyId: "5XxghpaGYOjMYfaggN0g0t",
            version: "SYSTEM_REBOOT_v5.0",
            songs: [
                { title: "THE INTRO", duration: "00:38", breakdown: "Initializing the takeover protocol. Short, sharp, and undeniable." },
                { title: "SWISS FRANCS / EASIER SAID THAN DONE", duration: "04:12", breakdown: "Dual-layer processing. Analyzing global currency vs. industry effort." },
                { title: "THE GET BACK", duration: "03:05", breakdown: "Retaliatory logic. Reclaiming the frequency from those who mismanaged the code." },
                { title: "I KNOW", duration: "01:22", breakdown: "Internal awareness check. Confirming the path while others remain in the dark." },
                { title: "CLIP 1", duration: "00:32", breakdown: "Short-form data transmission. A glitch in the regular programming." },
                { title: "100 MILL", feat: ["Jay Jody"], duration: "02:50", breakdown: "Financial objectives. Calculating the distance between the entity and the goal." },
                { title: "MICHAEL JUST SENT ME THIS CHOP", feat: ["Ginger Trill"], duration: "03:25", breakdown: "High-level node uplink. Two lyrical heavyweights troubleshooting the industry." },
                { title: "CLIP 2", duration: "00:51", breakdown: "Audio fragment recovery. Deepening the atmosphere of the KTK simulation." },
                { title: "TIES", feat: ["Kid Kaydence"], duration: "03:00", breakdown: "Network security. Discussing the loyalties that keep the mainframe secure." },
                { title: "STR8 TO HELL", duration: "02:28", breakdown: "Aggressive protocol. A direct descent into the rawest part of the simulation." },
                { title: "2 DEEP", feat: ["Blue Pappi"], duration: "03:09", breakdown: "Spatial analysis. When the entity has moved too far into the code to turn back." },
                { title: "IMPOSTERS", feat: ["Kid Kaydence"], duration: "04:08", breakdown: "Security threat detected. Identifying the anomalies pretending to be part of the system." },
                { title: "STILL BALL", feat: ["Slim Dumpie"], duration: "04:38", breakdown: "Endurance protocol. Continuing to operate at peak levels despite the glitches." },
                { title: "CLIP 3", duration: "00:21", breakdown: "Brief interference. A momentary pause in the monarchic broadcast." },
                { title: "DGMS", feat: ["Kid Kaydence", "Jay Jody"], duration: "03:25", breakdown: "Triple-node sync. 'Don't Get Me Started' - a defensive strike against the critics." },
                { title: "CLIP 4", duration: "00:20", breakdown: "Final atmospheric fragment before the endgame phase." },
                { title: "BIG LOVE", duration: "02:27", breakdown: "Emotional frequency scan. Sending gratitude to the loyal nodes in the network." },
                { title: "KTK", duration: "03:03", breakdown: "Title protocol: KILL THE KING. The final move to dismantle the old hierarchy." },
                { title: "THE OUTRO", duration: "01:12", breakdown: "Session logout. The kingdom has been successfully seized. System Standby." }
            ]
        },

        "P2-2023": {
            title: "P2: THE BIG HEARTED BAD GUY",
            spotifyId: "2ZELGiPamcUWqfGbYgw8Jb",
            songs: [
                { title: "Intro", duration: "00:49", breakdown: "System boot. Initializing the Paradise 2 architecture." },
                { title: "The Run", duration: "03:35", breakdown: "Documentation of the long-distance sprint to independence." },
                { title: "West Africa Time", feat: ["M.anifest"], duration: "04:03", breakdown: "Cross-border data sync. High-level lyrical uplink." },
                { title: "El Dorado", feat: ["Fly Anakin"], duration: "01:54", breakdown: "Searching for the golden frequency in a digital wasteland." },
                { title: "One Time", feat: ["Blxckie"], duration: "03:04", breakdown: "New-age protocol. A massive collision of two major system anomalies." },
                { title: "Ving Rhames", duration: "01:21", breakdown: "Hacking the frequency. The flow is cold and calculated." },
                { title: "Changes Interlude", duration: "00:42", breakdown: "System patching. Adapting to the evolving matrix." },
                { title: "Angelz and Demonz", duration: "02:33", breakdown: "The duality of the code. Balancing light and dark frequencies." },
                { title: "White Noise", feat: ["Jay Jody"], duration: "03:08", breakdown: "Blocking out external interference from the major label firewalls." },
                { title: "Set In Stone", feat: ["Joey Fatts"], duration: "02:06", breakdown: "Hard-coded legacy. From PTA to Long Beach uplink." },
                { title: "Ronnie's Interlude", duration: "01:30", breakdown: "Internal memory log. A personal tribute encrypted in the soul." },
                { title: "God Laughs", feat: ["Sjava", "Shekhinah"], duration: "03:19", breakdown: "Addressing the industry's architecture. Status: Red Pill." },
                { title: "Bruce Wayne", duration: "01:55", breakdown: "The duality of the hero and the villain within the rap matrix." },
                { title: "Too Much", duration: "03:20", breakdown: "Overloading the system with high-fidelity vibrations." },
                { title: "Champion", feat: ["M.anifest"], duration: "04:06", breakdown: "Victory lap code. Confirming dominant status in the simulation." },
                { title: "Better Now Interlude", duration: "01:24", breakdown: "Self-repair protocol. Optimizing the mental mainframe." },
                { title: "Better Now", duration: "02:43", breakdown: "Post-glitch recovery. The system is operating at 100% capacity." },
                { title: "Want It All", duration: "02:39", breakdown: "Resource acquisition. Taking everything the game tried to hide." },
                { title: "Outro", duration: "01:58", breakdown: "Session logout. The Big Hearted Bad Guy leaves the simulation." }
            ]
        },

        "DDL-2022": {
            title: "DEADLINES: FREE P2",
            spotifyId: "5DvFNfnvFyPLDZp5gQm8ir",
            songs: [
                { title: "BAD GUY", duration: "01:32", breakdown: "The transition into the 'Bad Guy' persona. Pure technical skill." },
                { title: "DEATH", feat: ["Quentin Miller"], duration: "02:45", breakdown: "A haunting collaboration. Analyzing the mortality of fame." },
                { title: "INTENTIONS", feat: ["Marcus Harvey"], duration: "03:58", breakdown: "Soulful encryption. Navigating love within the industry noise." },
                { title: "SOMETHING TO FIGHT FOR", feat: ["Jay Jody", "DJ Maphorisa"], duration: "04:42", breakdown: "Finding purpose within the digital noise of the industry." },
                { title: "DIFFERENT THINGS", feat: ["Yolophonik"], duration: "02:40", breakdown: "Divergent paths. When the code no longer aligns with the system." },
                { title: "BIGGER THAN ME", feat: ["Emtee"], duration: "03:12", breakdown: "A legendary uplink. Two kings discussing the weight of the crown." },
                { title: "GODLIKE", duration: "04:13", breakdown: "Final protocol. Asserting divine status over the rap simulation." }
            ]
        },
        "TBT-2022": {
            title: "THE BURNING TREE",
            spotifyId: "0NnJ99VCcTCuKBB2PUpdp2",
            version: "RE-UP_v4.20",
            songs: [
                {
                    title: "First Time 4 Everything",
                    feat: ["Boy Wonder"],
                    duration: "01:52",
                    breakdown: "System initialization. A hazy, soulful entry point into the burning tree simulation."
                },
                {
                    title: "For My Sanity",
                    duration: "03:24",
                    breakdown: "Mental firewall maintenance. Prioritizing psychological health over industry noise."
                },
                {
                    title: "Red Dragon",
                    feat: ["25K", "Jay Jody"],
                    duration: "03:17",
                    breakdown: "High-octane node collaboration. PTA's finest synching frequencies for total dominance."
                },
                {
                    title: "Bellator",
                    feat: ["IMP THA DON"],
                    duration: "02:11",
                    breakdown: "Combat protocol. Proving that the entity remains a warrior in the lyrical coliseum."
                },
                {
                    title: "Can't Open My Eyez",
                    duration: "03:00",
                    breakdown: "The simulation is blurring. A track documenting the altered perception of reality."
                },
                {
                    title: "Live Once Interlude",
                    feat: ["Loatinover Pounds"],
                    duration: "01:44",
                    breakdown: "A brief pause in the data stream. Reminding the users of the finite nature of the runtime."
                },
                {
                    title: "More Than Enough",
                    feat: ["Maggz"],
                    duration: "02:46",
                    breakdown: "Uplink with a veteran node. Proving that Reece's frequency is timeless and sufficient."
                },
                {
                    title: "Intentions Interlude",
                    duration: "02:13",
                    breakdown: "A moment of clarity. Decrypting the true motives behind the actions taken."
                },
                {
                    title: "FRIEDay The 13th",
                    duration: "01:21",
                    breakdown: "System logout. A high-voltage, glitchy exit from the psychedelic mainframe."
                }
            ]
        },
        "HCW-2021": {
            title: "HEAVEN CAN WAIT (VOL. 1)",
            spotifyId: "6wEjzLTreHIS9pOdZ1CUis",
            version: "BLUE_TAPE_v1.0",
            songs: [
                {
                    title: "thE whitE lighT",
                    feat: ["ThandoNje"],
                    duration: "05:41",
                    breakdown: "A cinematic opening frequency. The light at the end of the industry tunnel."
                },
                {
                    title: "drivE sloW",
                    duration: "03:46",
                    breakdown: "Calibrating the pace. Avoiding the traps of the fast-paced industry simulation."
                },
                {
                    title: "tufF lucK",
                    duration: "03:40",
                    breakdown: "Processing the harsh realities of the independent hustle. Logic: Unyielding."
                },
                {
                    title: "blvcK kidZ",
                    duration: "03:18",
                    breakdown: "A localized frequency for the youth operating within the Pretoria node."
                },
                {
                    title: "bilL russelL",
                    feat: ["Saul Madiope", "Malusi Masia"],
                    duration: "03:21",
                    breakdown: "Named after a legend. Achieving 'Champion' status across multiple hardware cycles."
                },
                {
                    title: "ouT oF reacH",
                    duration: "03:50",
                    breakdown: "Signal lost. The duo operates on a frequency too high for the radar to detect."
                },
                {
                    title: "morE thaN a nighT",
                    feat: ["Ayanda Jiya"],
                    duration: "03:03",
                    breakdown: "A soulful uplink. Analyzing the duration of the grind beyond the immediate cycle."
                },
                {
                    title: "automatiC",
                    duration: "03:22",
                    breakdown: "Execution is hard-coded. Zero latency in the lyrical delivery."
                },
                {
                    title: "ridiculouS",
                    duration: "03:08",
                    breakdown: "A strike against the absurd nature of the mainstream music simulation."
                },
                {
                    title: "indooR interludE",
                    feat: ["Saul Madiope"],
                    duration: "04:00",
                    breakdown: "Quarantine logs. Thoughts trapped inside the mainframe during the 2020-21 lock cycles."
                },
                {
                    title: "thE confrontatioN",
                    duration: "04:41",
                    breakdown: "The final showdown. Jay Jody and A-Reece synching frequencies for total system dominance."
                }
            ]
        },

        // 2021: THE CRITICAL ARCHIVE
        "TTM-2021": {
            title: "TODAY'S TRAGEDY, TOMORROW'S MEMORY",
            spotifyId: "4vhWSUXx9WQD5q4dZ5fq2F",
            version: "STABLE_v1.0",
            songs: [
                {
                    title: "MARK 15:35",
                    duration: "02:17",
                    breakdown: "System initiation. A somber, drumless reflection on death and spiritual loss. Status: Deeply personal."
                },
                {
                    title: "HIBACHI",
                    duration: "02:17",
                    breakdown: "High-heat lyricism. Calibrating success over soulful boom-bap architecture."
                },
                {
                    title: "THE 5 YEAR PLAN",
                    feat: ["Wordz"],
                    duration: "03:20",
                    breakdown: "Mapping out the escape from industry programmed limitations. Strategy: Long-term."
                },
                {
                    title: "THE SAME THING",
                    feat: ["Jay Jody"],
                    duration: "04:41",
                    breakdown: "Analyzing the repetitive loops of life and the consequences of the wrong data paths."
                },
                {
                    title: "NIGHTMARE ON BRYANSTON DR (FREESTYLE)",
                    feat: ["BeloSalo"],
                    duration: "04:16",
                    breakdown: "Improvisational data dump. A nocturnal ride through the city's dark frequencies."
                },
                {
                    title: "DICHOTOMY",
                    duration: "01:40",
                    breakdown: "Internal conflict log. Decrypting the tension between fame and real-world relationships."
                },
                {
                    title: "NO MAN'S LAND",
                    feat: ["Wordz"],
                    duration: "04:03",
                    breakdown: "A strike against the prison system and street-level glitches. Zone: High Danger."
                },
                {
                    title: "JIMMY'S INTERLUDE",
                    feat: ["Ayanda Jiya"],
                    duration: "04:18",
                    breakdown: "Soulful uplink. Honoring the ancestors and the longevity of the records."
                },
                {
                    title: "RE$IDUAL $ELF-IMAGE",
                    feat: ["Ayanda Jiya"],
                    duration: "04:19",
                    breakdown: "Defining the digital self. Choosing honesty over accolades. Status: Pure."
                },
                {
                    title: "MORNING PEACE",
                    feat: ["Jay Jody"],
                    duration: "03:58",
                    breakdown: "Calibrating the system for tranquility. A lush, synth-driven morning log."
                },
                {
                    title: "BRAVO",
                    feat: ["Stogie T", "BeloSalo"],
                    duration: "03:48",
                    breakdown: "High-level node connection. Lyrical masters troubleshoot the industry simulation."
                },
                {
                    title: "OVER ME",
                    duration: "02:37",
                    breakdown: "System logout. Asserting that the entity has moved beyond external control."
                },
                {
                    title: "DOTTED LINEZ",
                    duration: "02:19",
                    breakdown: "The final contract. Documentation of the escape from the cage. Freedom: Hard-coded."
                }
            ]
        },
        // 2017: THE CULT CLASSIC
        "REF-2019": {
            title: "REECE EFFECT",
            spotifyId: "3Wqo71jJEmZPVhTWmz4c54",
            version: "TWC_v3.0",
            songs: [
                {
                    title: "THE PREAMBLE",
                    duration: "01:20",
                    breakdown: "System initiation. Defining the legal and lyrical boundaries of the Reece Effect simulation."
                },
                {
                    title: "MA$QUERADE PARTY",
                    feat: ["Wordz"],
                    duration: "02:52",
                    breakdown: "Analyzing the industry's social facades. Decrypting the masks worn by the simulation's elite."
                },
                {
                    title: "FEAR NO MAN",
                    feat: ["EX Global", "IMP THA DON", "Krish", "Wordz"],
                    duration: "04:13",
                    breakdown: "Security protocol: Alpha. A high-bandwidth collective strike against industry intimidation."
                },
                {
                    title: "$TRANGE HABIT$",
                    feat: ["EX Global", "Wordz"],
                    duration: "03:59",
                    breakdown: "Error log analysis. Documenting the anomalies and habits developed within the independent grind."
                },
                {
                    title: "RE$PON$IBILITIE$",
                    feat: ["EX Global", "Wordz"],
                    duration: "02:24",
                    breakdown: "System maintenance. The weight of supporting the entire network on one mainframe."
                },
                {
                    title: "WE BOTH KNOW BETTER",
                    duration: "03:25",
                    breakdown: "Human-interface protocol. A direct, unencrypted transmission about mutual understanding and regret."
                },
                {
                    title: "FATE INTERLUDE",
                    duration: "01:21",
                    breakdown: "Data processing pause. A reflection on the deterministic nature of the success code."
                },
                {
                    title: "$AFE HAVEN",
                    feat: ["EX Global", "Krish", "Wordz"],
                    duration: "02:43",
                    breakdown: "Encrypted zone. Creating a firewall-protected space for the collective to exist outside the matrix."
                },
                {
                    title: "GIRL$ GOT DREAM$",
                    duration: "02:21",
                    breakdown: "Analyzing external aspirations. When the simulation's inhabitants seek a path beyond the mainframe."
                },
                {
                    title: "LA$T RE$ORT",
                    duration: "01:58",
                    breakdown: "Emergency protocol. The final backup plan when the industry tries to shut down the signal."
                },
                {
                    title: "HONE$T",
                    duration: "02:06",
                    breakdown: "Final integrity check. Pure bitrate honesty. No encryption. No lies. Logout successful."
                }
            ]
        },
        // 2017: THE CULT CLASSIC
        "EP21-2018": {
            title: "AND I'M ONLY 21",
            spotifyId: "406gzLr0x2p2aXdStMCT2u",
            year: "2018",
            status: "VERSION_2.1_UPGRADE",
            songs: [
                { title: "New Balance", breakdown: "System recalibration. Finding stability while balancing the weight of the crown." },
                { title: "I'm Only 21", breakdown: "The core manifesto. A reminder of the age-to-skill ratio anomaly." },
                { title: "Sloppy", breakdown: "Flow-state modulation. Intentionally relaxed delivery to showcase technical ease." },
                { title: "To The Top", breakdown: "Vertical ascent logic. Confirming the trajectory remains aimed at the peak." },
                { title: "Everything", breakdown: "The total sum. A closing summary of what he has gained and what he represents." }
            ]
        },

        // 2017: THE CULT CLASSIC
        "FMT-2017": {
            title: "FROM ME TO YOU & ONLY YOU",
            spotifyId: "50kl134khPMtu1FVrniPmi",
            year: "2017",
            status: "INDEPENDENCE_PROTOCOL",
            songs: [
                { title: "The Promise Land", breakdown: "Setting the coordinates. The entrance to a new era of freedom." },
                { title: "7days After (feat. Zoocci Coke Dope)", breakdown: "Collaborative frequency. The chemistry of a winning partnership." },
                { title: "Rio (feat. Flame)", breakdown: "High-octane output. A staple in the Revenge Club collective archives." },
                { title: "Off The Rip", breakdown: "Unfiltered data stream. Direct, immediate, and high impact." },
                { title: "Pride (feat. Rowlene)", breakdown: "Soul-layer integration. A classic duet exploring the human ego." },
                { title: "Rarri", breakdown: "Speed and trajectory. Manifesting the fast lane through sonic code." },
                { title: "On My Own", breakdown: "The declaration of independence. The moment he broke free from the labels." },
                { title: "On Ground", breakdown: "Locality verification. Staying connected to the roots of Pretoria West." },
                { title: "About the Dough (feat. Flame)", breakdown: "Resource acquisition logic. Focusing on the goal without distraction." },
                { title: "Kimchi", breakdown: "Refined taste profile. A unique flavor in the discography directory." },
                { title: "Sloppy", breakdown: "Relaxed cadence. Testing the boundaries of traditional flow." },
                { title: "Feelings (feat. Flame)", breakdown: "A rare emotional vulnerability that resonated through the entire fan-base matrix." },
                { title: "Until I Can Afford (feat. Enkei)", breakdown: "The ambition loop. Continuous striving for the next level." },
                { title: "To The Top", breakdown: "Vertical progression. Ascending the industry hierarchy on his own terms." },
                { title: "Clarice", breakdown: "Closing sequence. A cinematic ending to a pivotal 2017 build." }
            ]
        },

        // 2016: THE GENESIS
        "PRD-2016": {
            title: "PARADISE",
            spotifyId: "06sKNMeycoEyTQKy4bnOKs",
            year: "2016",
            status: "LEGACY_NODE",
            songs: [
                { title: "Paradise", breakdown: "The initial entry. A blueprint for the journey ahead." },
                { title: "Mgani", breakdown: "Mainstream/Underground bridge. High-frequency melodic data." },
                { title: "Saba Weli (feat. Glithe)", breakdown: "Introspective sequence. Atmospheric production detected." },
                { title: "Make It (feat. MashBeatz)", breakdown: "The hunger protocol. Early vengeance vibes." },
                { title: "What's My Name", breakdown: "Identity verification. Affirming the lyricist's presence." },
                { title: "Winning (feat. Emtee)", breakdown: "A dual-link with the legend. High-energy output." },
                { title: "Crushing It", breakdown: "Momentum maintenance. No signal drops detected." },
                { title: "Couldn't (feat. Emtee)", breakdown: "The breakout stream. Certified platinum code." },
                { title: "One Shot", breakdown: "Precision accuracy. Every verse a direct hit." },
                { title: "Zimbali", breakdown: "The aspiration log. Manifesting a digital luxury." },
                { title: "Boom (feat. Amanda Black)", breakdown: "Soulful frequency. Human emotion layer integrated." },
                { title: "Hustlers (feat. P-Jay & Emtee)", breakdown: "Street-level node. Collaborative data stream." },
                { title: "All Names", breakdown: "The ledger. Naming those who paved the way." },
                { title: "Not Anymore", breakdown: "System update. Shifting from the old version to the new." },
                { title: "You (feat. A-Reece)", breakdown: "Self-reflective loop. A core system check." },
                { title: "Family (feat. P-Jay & Amanda Black)", breakdown: "Origin data. High priority sentimental link." },
                { title: "Se Benza (feat. Amanda Black)", breakdown: "The work protocol. Continuous operation logic." },
                { title: "Amen (feat. L-Tido)", breakdown: "Closing prayer. Final sequence of the 2016 build." }
            ]
        }
    };

    // Fallback if ID is not found in database
    const album = database[albumId || ""] || database["P2-2023"];

    return (
        <div className="decryption-page">
            <div className="container-fluid">
                <div className="row min-vh-100">
                    {/* LEFT SIDE: THE TERMINAL PLAYER */}
                    <div className="col-md-5 player-section p-5">
                        <div className="sticky-top" style={{ top: '100px' }}>
                            <Link to="/music" className="text-green mb-4 d-inline-block text-decoration-none">
                                {">"} BACK_TO_DATABASE
                            </Link>

                            <div className="status-header mb-4">
                                <span className="blink">●</span> STREAMING_LIVE: {album.title}
                            </div>

                            <div className="player-wrapper mb-4">
                                <iframe
                                    src={`https://open.spotify.com/embed/album/${album.spotifyId}?utm_source=generator&theme=0`}
                                    width="100%"
                                    height="380"
                                    frameBorder="0"
                                    allow="encrypted-media"
                                    className="spotify-embed"
                                    title="Spotify Player"
                                ></iframe>

                            </div>

                            <div className="terminal-log mt-4">
                                <p>{" > "} CONNECTION_ESTABLISHED...</p>
                                <p>{" > "} DECRYPTING_AUDIO_LAYERS...</p>
                                <p>{" > "} ID: {albumId} EXTRACTION_SUCCESSFUL.</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: THE DECODED MANIFEST */}
                    <div className="col-md-7 archive-section p-5">
                        <div className="manifest-header mb-5">
                            <h2 className="text-green">AUDIO_MANIFEST_LIST</h2>
                            <p className="text-muted small">SUBJECT: {album.title} // DECODED_SUCCESSFULLY</p>
                        </div>

                        <div className="song-list-container">
                            {album.songs.map((song: any, idx: number) => (
                                <div
                                    key={idx}
                                    className={`song-item ${activeSong === idx ? 'active' : ''}`}
                                    onClick={() => setActiveSong(idx)}
                                >
                                    <div className="song-header d-flex align-items-center">
                                        <span className="song-number me-3">TRK_{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</span>
                                        <h4 className="song-title m-0">{song.title}</h4>
                                    </div>

                                    {activeSong === idx && (
                                        <div className="song-breakdown mt-3">
                                            <div className="breakdown-inner">
                                                <span className="text-green me-2">ANALYSIS:</span>
                                                {song.breakdown}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlbumDetail;