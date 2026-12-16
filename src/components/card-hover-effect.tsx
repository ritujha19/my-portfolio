import { cn } from "../lib/utils";
import { AnimatePresence, motion } from "motion/react";

import { useState } from "react";

export const HoverEffect = ({
  items,
  className,
}: {
  items: Array<{ title: string; description: string; link: string }>;
  className?: string;
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-5 px-4 py-8 sm:gap-8 sm:px-8 md:grid-cols-[60fr_40fr] lg:px-12",
        className,
      )}
    >
      {items.map((item: any, idx: number) => {
        const card = (
          <>
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 block h-full w-full rounded-3xl bg-neutral-200 dark:bg-slate-800/80"
                  style={{
                    boxShadow:
                      "0 0 0 1px #475569, 0 0 20px 4px rgba(71, 85, 105, 0.6)",
                  }}
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.25 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.25, delay: 0.05 },
                  }}
                />
              )}
            </AnimatePresence>
            <Card>
              {item.content ? (
                item.content
              ) : (
                <>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </>
              )}
            </Card>
          </>
        );
        const className = "relative group block h-full w-full min-w-0 p-2";
        const onMouseEnter = () => setHoveredIndex(idx);
        const onMouseLeave = () => setHoveredIndex(null);

        return item.content ? (
          <div
            key={item.link}
            className={className}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            {card}
          </div>
        ) : (
          <a
            key={item.link}
            href={item.link}
            className={className}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            {card}
          </a>
        );
      })}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative z-20 h-full w-full overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/20 dark:bg-black",
        className,
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-zinc-100 font-bold tracking-wide mt-4", className)}>
      {children}
    </h4>
  );
};
export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        "mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm",
        className,
      )}
    >
      {children}
    </p>
  );
};
