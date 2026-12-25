import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SynagogueIconLight as SynagogueIconLightClassic, SynagogueIconRegular as SynagogueIconRegularClassic, SynagogueIconSolid as SynagogueIconSolidClassic, SynagogueIconThin as SynagogueIconThinClassic } from "../static/classic/s.js";
import { SynagogueIconDefault as SynagogueIconDefaultDuotone, SynagogueIconLight as SynagogueIconLightDuotone, SynagogueIconRegular as SynagogueIconRegularDuotone, SynagogueIconThin as SynagogueIconThinDuotone } from "../static/duotone/s.js";
import { SynagogueIconLight as SynagogueIconLightSharp, SynagogueIconRegular as SynagogueIconRegularSharp, SynagogueIconSolid as SynagogueIconSolidSharp, SynagogueIconThin as SynagogueIconThinSharp } from "../static/sharp/s.js";
import { SynagogueIconLight as SynagogueIconLightSharpDuotone, SynagogueIconRegular as SynagogueIconRegularSharpDuotone, SynagogueIconSolid as SynagogueIconSolidSharpDuotone, SynagogueIconThin as SynagogueIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SynagogueIconLightClassic,
    "regular": SynagogueIconRegularClassic,
    "solid": SynagogueIconSolidClassic,
    "thin": SynagogueIconThinClassic,
  },
  "duotone": {
    "default": SynagogueIconDefaultDuotone,
    "light": SynagogueIconLightDuotone,
    "regular": SynagogueIconRegularDuotone,
    "thin": SynagogueIconThinDuotone,
  },
  "sharp": {
    "light": SynagogueIconLightSharp,
    "regular": SynagogueIconRegularSharp,
    "solid": SynagogueIconSolidSharp,
    "thin": SynagogueIconThinSharp,
  },
  "sharp-duotone": {
    "light": SynagogueIconLightSharpDuotone,
    "regular": SynagogueIconRegularSharpDuotone,
    "solid": SynagogueIconSolidSharpDuotone,
    "thin": SynagogueIconThinSharpDuotone,
  },
};

export const SynagogueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
