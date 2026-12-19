import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaCodeBranch,
  FaStar,
  FaUsers,
  FaFolder,
  FaExternalLinkAlt,
} from "react-icons/fa";

const GITHUB_USERNAME = "ankurpatel926091-arch";

const GithubStats = () => {
  const [userStats, setUserStats] = useState(null);
  const [topRepos, setTopRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setLoading(true);
        const userRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}`
        );
        if (!userRes.ok) throw new Error("Failed to fetch user");
        const userData = await userRes.json();
        setUserStats(userData);

        const reposRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
        );
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          setTopRepos(reposData);
        }
      } catch (err) {
        console.error("GitHub API fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  return (
    <section
      id="github"
      className="relative py-24 bg-white text-[#111111] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="uppercase tracking-[4px] font-semibold text-xs inline-flex items-center justify-center gap-2"
            style={{ color: "var(--accent-strong)" }}
          >
            <FaGithub className="text-base" /> Live Open Source
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-[#111111]">
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              GitHub
            </span>{" "}
            Activity &amp; Stats
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-[#52525B] leading-relaxed">
            Real-time open source statistics and public repositories fetched live from GitHub API.
          </p>
        </motion.div>

        {/* Stats Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-[#F4F4F5] border border-black/5 animate-pulse"
              />
            ))}
          </div>
        ) : error || !userStats ? (
          <div className="text-center py-10 bg-[#F8F8F8] rounded-2xl border border-black/8">
            <p className="text-[#52525B] mb-4">Could not load live GitHub API stats at the moment.</p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] text-white font-semibold hover:bg-[#27272A] transition"
            >
              <FaGithub /> Visit GitHub Profile
            </a>
          </div>
        ) : (
          <>
            {/* Live Metrics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#F8F8F8] hover:bg-white border border-black/8 shadow-2xs hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#52525B] text-sm font-medium">Public Repos</span>
                  <div
                    className="p-2 rounded-xl bg-white border border-black/8"
                    style={{ color: "var(--accent-strong)" }}
                  >
                    <FaFolder className="text-lg" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#111111]">{userStats.public_repos}</h3>
                <span className="text-xs font-medium mt-1 block" style={{ color: "var(--accent-strong)" }}>
                  Active Code Repos
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#F8F8F8] hover:bg-white border border-black/8 shadow-2xs hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#52525B] text-sm font-medium">Followers</span>
                  <div
                    className="p-2 rounded-xl bg-white border border-black/8"
                    style={{ color: "var(--accent-strong)" }}
                  >
                    <FaUsers className="text-lg" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#111111]">{userStats.followers}</h3>
                <span className="text-xs font-medium mt-1 block" style={{ color: "var(--accent-strong)" }}>
                  GitHub Community
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#F8F8F8] hover:bg-white border border-black/8 shadow-2xs hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#52525B] text-sm font-medium">Public Gists</span>
                  <div
                    className="p-2 rounded-xl bg-white border border-black/8"
                    style={{ color: "var(--accent-strong)" }}
                  >
                    <FaCodeBranch className="text-lg" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[#111111]">{userStats.public_gists || 0}</h3>
                <span className="text-xs font-medium mt-1 block" style={{ color: "var(--accent-strong)" }}>
                  Code Snippets
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#F8F8F8] hover:bg-white border border-black/8 shadow-2xs hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#52525B] text-sm font-medium">Account Created</span>
                  <div
                    className="p-2 rounded-xl bg-white border border-black/8"
                    style={{ color: "var(--accent-strong)" }}
                  >
                    <FaGithub className="text-lg" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#111111]">
                  {new Date(userStats.created_at).getFullYear()}
                </h3>
                <span className="text-xs font-medium mt-1 block" style={{ color: "var(--accent-strong)" }}>
                  Joined GitHub
                </span>
              </motion.div>
            </div>

            {/* Top Repositories Grid */}
            {topRepos.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-[#111111] mb-6 flex items-center gap-2">
                  <FaStar style={{ color: "var(--accent)" }} /> Recent Public Repositories
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-6 rounded-2xl bg-[#F8F8F8] border border-black/8 hover:border-black/20 hover:bg-white hover:shadow-md transition group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-[#111111] flex items-center gap-2">
                            <FaFolder style={{ color: "var(--accent-strong)" }} className="text-sm" />
                            <span className="truncate max-w-[180px]">{repo.name}</span>
                          </h4>
                          <FaExternalLinkAlt className="text-xs text-[#9CA3AF] group-hover:text-[#111111] transition" />
                        </div>

                        <p className="text-xs text-[#52525B] line-clamp-2 mb-4">
                          {repo.description || "No description provided."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#52525B] pt-3 border-t border-black/8">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 font-medium text-[#111111]">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: "var(--accent)" }}
                            />
                            {repo.language}
                          </span>
                        )}

                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <FaStar style={{ color: "var(--accent)" }} /> {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaCodeBranch className="text-[#6B7280]" /> {repo.forks_count}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* CTA to GitHub */}
        <div className="mt-12 text-center">
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#27272A] text-white font-semibold transition hover:scale-105 text-sm shadow-sm"
          >
            <FaGithub className="text-lg" style={{ color: "var(--accent)" }} />
            <span>Explore Full GitHub Profile</span>
            <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GithubStats;
