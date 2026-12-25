import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  LaravelIconDefault,
  LastfmIconDefault,
  LastfmSquareIconDefault,
  LeanpubIconDefault,
  LeetcodeIconDefault,
  LessIconDefault,
  LetsEncryptIconDefault,
  LetterboxdIconDefault,
  LineIconDefault,
  LinkedinIconDefault,
  LinkedinInIconDefault,
  LinktreeIconDefault,
  LinodeIconDefault,
  LinuxIconDefault,
  LumonIconDefault,
  LumonDropIconDefault,
  LyftIconDefault,
} from "../../../icons/static/brands/l.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const LaravelVariants = {
  "default": LaravelIconDefault,
};

export const LaravelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LaravelVariants[variant as keyof typeof LaravelVariants]
      ?? LaravelVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LaravelIcon instead. */
export { LaravelIcon as Laravel };

const LastfmVariants = {
  "default": LastfmIconDefault,
};

export const LastfmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LastfmVariants[variant as keyof typeof LastfmVariants]
      ?? LastfmVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LastfmIcon instead. */
export { LastfmIcon as Lastfm };

const LastfmSquareVariants = {
  "default": LastfmSquareIconDefault,
};

export const LastfmSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LastfmSquareVariants[variant as keyof typeof LastfmSquareVariants]
      ?? LastfmSquareVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LastfmSquareIcon instead. */
export { LastfmSquareIcon as LastfmSquare };

const LeanpubVariants = {
  "default": LeanpubIconDefault,
};

export const LeanpubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeanpubVariants[variant as keyof typeof LeanpubVariants]
      ?? LeanpubVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeanpubIcon instead. */
export { LeanpubIcon as Leanpub };

const LeetcodeVariants = {
  "default": LeetcodeIconDefault,
};

export const LeetcodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LeetcodeVariants[variant as keyof typeof LeetcodeVariants]
      ?? LeetcodeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LeetcodeIcon instead. */
export { LeetcodeIcon as Leetcode };

const LessVariants = {
  "default": LessIconDefault,
};

export const LessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LessVariants[variant as keyof typeof LessVariants]
      ?? LessVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LessIcon instead. */
export { LessIcon as Less };

const LetsEncryptVariants = {
  "default": LetsEncryptIconDefault,
};

export const LetsEncryptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LetsEncryptVariants[variant as keyof typeof LetsEncryptVariants]
      ?? LetsEncryptVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LetsEncryptIcon instead. */
export { LetsEncryptIcon as LetsEncrypt };

const LetterboxdVariants = {
  "default": LetterboxdIconDefault,
};

export const LetterboxdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LetterboxdVariants[variant as keyof typeof LetterboxdVariants]
      ?? LetterboxdVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LetterboxdIcon instead. */
export { LetterboxdIcon as Letterboxd };

const LineVariants = {
  "default": LineIconDefault,
};

export const LineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LineVariants[variant as keyof typeof LineVariants]
      ?? LineVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LineIcon instead. */
export { LineIcon as Line };

const LinkedinVariants = {
  "default": LinkedinIconDefault,
};

export const LinkedinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkedinVariants[variant as keyof typeof LinkedinVariants]
      ?? LinkedinVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkedinIcon instead. */
export { LinkedinIcon as Linkedin };

const LinkedinInVariants = {
  "default": LinkedinInIconDefault,
};

export const LinkedinInIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinkedinInVariants[variant as keyof typeof LinkedinInVariants]
      ?? LinkedinInVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinkedinInIcon instead. */
export { LinkedinInIcon as LinkedinIn };

const LinktreeVariants = {
  "default": LinktreeIconDefault,
};

export const LinktreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinktreeVariants[variant as keyof typeof LinktreeVariants]
      ?? LinktreeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinktreeIcon instead. */
export { LinktreeIcon as Linktree };

const LinodeVariants = {
  "default": LinodeIconDefault,
};

export const LinodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinodeVariants[variant as keyof typeof LinodeVariants]
      ?? LinodeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinodeIcon instead. */
export { LinodeIcon as Linode };

const LinuxVariants = {
  "default": LinuxIconDefault,
};

export const LinuxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LinuxVariants[variant as keyof typeof LinuxVariants]
      ?? LinuxVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LinuxIcon instead. */
export { LinuxIcon as Linux };

const LumonVariants = {
  "default": LumonIconDefault,
};

export const LumonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LumonVariants[variant as keyof typeof LumonVariants]
      ?? LumonVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LumonIcon instead. */
export { LumonIcon as Lumon };

const LumonDropVariants = {
  "default": LumonDropIconDefault,
};

export const LumonDropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LumonDropVariants[variant as keyof typeof LumonDropVariants]
      ?? LumonDropVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LumonDropIcon instead. */
export { LumonDropIcon as LumonDrop };

const LyftVariants = {
  "default": LyftIconDefault,
};

export const LyftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = LyftVariants[variant as keyof typeof LyftVariants]
      ?? LyftVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use LyftIcon instead. */
export { LyftIcon as Lyft };
