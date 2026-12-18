"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiEdit3 } from "react-icons/fi";

const BLOG_URL =
  process.env.NEXT_PUBLIC_BLOG_URL || "https://blog.basaraner.dev";

interface SocialLinkProps {
  readonly href: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly label: string;
  readonly isBlog?: boolean;
}

/**
 * Animated icon link. Blog links fade the page out before navigating.
 */
function SocialLink({
  href,
  icon: Icon,
  label,
  isBlog = false,
}: SocialLinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (isBlog) {
      e.preventDefault();

      document.body.style.transition = "opacity 0.5s ease-out";
      document.body.style.opacity = "0";

      setTimeout(() => {
        window.open(href, "_self");
        document.body.style.opacity = "1";
      }, 500);
    }
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      onClick={handleClick}
      className="group"
      whileHover={{
        scale: 1.1,
        rotate: 0,
      }}
      whileTap={{
        scale: 0.9,
        rotate: 0,
      }}
      transition={{
        rotate: {
          type: "spring",
          stiffness: 400,
          damping: 17,
        },
        scale: {
          type: "spring",
          stiffness: 400,
          damping: 17,
        },
      }}
      aria-label={label}
    >
      <Icon
        className="w-5 h-5 transition-colors duration-200 text-foreground/60 hover:text-foreground"
      />
    </motion.a>
  );
}

/**
 * Row of social/profile links (GitHub, LinkedIn, email, blog).
 */
export function SocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="flex justify-center gap-6 mt-8"
    >
      <SocialLink
        href="https://github.com/hbasaraner"
        icon={FiGithub}
        label="GitHub"
      />
      <SocialLink
        href="https://linkedin.com/in/hbasaraner"
        icon={FiLinkedin}
        label="LinkedIn"
      />
      <SocialLink
        href="mailto:hayrettin@basaraner.dev"
        icon={FiMail}
        label="Email"
      />
      <SocialLink
        href={BLOG_URL}
        icon={FiEdit3}
        label="Blog"
        isBlog
      />
    </motion.div>
  );
}
