"use client";

import QuizWidget from "@/components/quiz/QuizWidget";

interface Props {
  settings?: Record<string, string>;
}

export default function QuizTab({ settings }: Props) {
  const discountPercent = settings?.discount_percent
    ? Number(settings.discount_percent)
    : undefined;
  return <QuizWidget discountPercent={discountPercent} />;
}
