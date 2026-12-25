import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ObsStudioIconDefault,
  ObsidianIconDefault,
  OctopusDeployIconDefault,
  OdnoklassnikiIconDefault,
  OdnoklassnikiSquareIconDefault,
  OdyseeIconDefault,
  OldRepublicIconDefault,
  OpenaiIconDefault,
  OpencartIconDefault,
  OpenidIconDefault,
  OpenstreetmapIconDefault,
  OpensuseIconDefault,
  OperaIconDefault,
  OptinMonsterIconDefault,
  OrcidIconDefault,
  OsiIconDefault,
} from "../../../icons/static/brands/o.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ObsStudioVariants = {
  "default": ObsStudioIconDefault,
};

export const ObsStudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObsStudioVariants[variant as keyof typeof ObsStudioVariants]
      ?? ObsStudioVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObsStudioIcon instead. */
export { ObsStudioIcon as ObsStudio };

const ObsidianVariants = {
  "default": ObsidianIconDefault,
};

export const ObsidianIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObsidianVariants[variant as keyof typeof ObsidianVariants]
      ?? ObsidianVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObsidianIcon instead. */
export { ObsidianIcon as Obsidian };

const OctopusDeployVariants = {
  "default": OctopusDeployIconDefault,
};

export const OctopusDeployIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctopusDeployVariants[variant as keyof typeof OctopusDeployVariants]
      ?? OctopusDeployVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctopusDeployIcon instead. */
export { OctopusDeployIcon as OctopusDeploy };

const OdnoklassnikiVariants = {
  "default": OdnoklassnikiIconDefault,
};

export const OdnoklassnikiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OdnoklassnikiVariants[variant as keyof typeof OdnoklassnikiVariants]
      ?? OdnoklassnikiVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OdnoklassnikiIcon instead. */
export { OdnoklassnikiIcon as Odnoklassniki };

const OdnoklassnikiSquareVariants = {
  "default": OdnoklassnikiSquareIconDefault,
};

export const OdnoklassnikiSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OdnoklassnikiSquareVariants[variant as keyof typeof OdnoklassnikiSquareVariants]
      ?? OdnoklassnikiSquareVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OdnoklassnikiSquareIcon instead. */
export { OdnoklassnikiSquareIcon as OdnoklassnikiSquare };

const OdyseeVariants = {
  "default": OdyseeIconDefault,
};

export const OdyseeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OdyseeVariants[variant as keyof typeof OdyseeVariants]
      ?? OdyseeVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OdyseeIcon instead. */
export { OdyseeIcon as Odysee };

const OldRepublicVariants = {
  "default": OldRepublicIconDefault,
};

export const OldRepublicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OldRepublicVariants[variant as keyof typeof OldRepublicVariants]
      ?? OldRepublicVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OldRepublicIcon instead. */
export { OldRepublicIcon as OldRepublic };

const OpenaiVariants = {
  "default": OpenaiIconDefault,
};

export const OpenaiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpenaiVariants[variant as keyof typeof OpenaiVariants]
      ?? OpenaiVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpenaiIcon instead. */
export { OpenaiIcon as Openai };

const OpencartVariants = {
  "default": OpencartIconDefault,
};

export const OpencartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpencartVariants[variant as keyof typeof OpencartVariants]
      ?? OpencartVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpencartIcon instead. */
export { OpencartIcon as Opencart };

const OpenidVariants = {
  "default": OpenidIconDefault,
};

export const OpenidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpenidVariants[variant as keyof typeof OpenidVariants]
      ?? OpenidVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpenidIcon instead. */
export { OpenidIcon as Openid };

const OpenstreetmapVariants = {
  "default": OpenstreetmapIconDefault,
};

export const OpenstreetmapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpenstreetmapVariants[variant as keyof typeof OpenstreetmapVariants]
      ?? OpenstreetmapVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpenstreetmapIcon instead. */
export { OpenstreetmapIcon as Openstreetmap };

const OpensuseVariants = {
  "default": OpensuseIconDefault,
};

export const OpensuseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpensuseVariants[variant as keyof typeof OpensuseVariants]
      ?? OpensuseVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpensuseIcon instead. */
export { OpensuseIcon as Opensuse };

const OperaVariants = {
  "default": OperaIconDefault,
};

export const OperaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OperaVariants[variant as keyof typeof OperaVariants]
      ?? OperaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OperaIcon instead. */
export { OperaIcon as Opera };

const OptinMonsterVariants = {
  "default": OptinMonsterIconDefault,
};

export const OptinMonsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OptinMonsterVariants[variant as keyof typeof OptinMonsterVariants]
      ?? OptinMonsterVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OptinMonsterIcon instead. */
export { OptinMonsterIcon as OptinMonster };

const OrcidVariants = {
  "default": OrcidIconDefault,
};

export const OrcidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OrcidVariants[variant as keyof typeof OrcidVariants]
      ?? OrcidVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OrcidIcon instead. */
export { OrcidIcon as Orcid };

const OsiVariants = {
  "default": OsiIconDefault,
};

export const OsiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OsiVariants[variant as keyof typeof OsiVariants]
      ?? OsiVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OsiIcon instead. */
export { OsiIcon as Osi };
