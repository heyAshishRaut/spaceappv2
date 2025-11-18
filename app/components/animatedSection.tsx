"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedSection({
    children,
}: {
    children: React.ReactNode;
}) {
    const ref = useRef(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    const isInView = useInView(ref, { once: true, amount: 0.1 });

    useEffect(() => {
        if (isInView) setHasAnimated(true);
    }, [isInView]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="overflow-visible"
        >
            {children}
        </motion.div>
    );
}
