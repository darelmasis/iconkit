import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceThinkingIconLight as FaceThinkingIconLightClassic, FaceThinkingIconRegular as FaceThinkingIconRegularClassic, FaceThinkingIconSolid as FaceThinkingIconSolidClassic, FaceThinkingIconThin as FaceThinkingIconThinClassic } from "../static/classic/f.js";
import { FaceThinkingIconDefault as FaceThinkingIconDefaultDuotone, FaceThinkingIconLight as FaceThinkingIconLightDuotone, FaceThinkingIconRegular as FaceThinkingIconRegularDuotone, FaceThinkingIconThin as FaceThinkingIconThinDuotone } from "../static/duotone/f.js";
import { FaceThinkingIconLight as FaceThinkingIconLightSharp, FaceThinkingIconRegular as FaceThinkingIconRegularSharp, FaceThinkingIconSolid as FaceThinkingIconSolidSharp, FaceThinkingIconThin as FaceThinkingIconThinSharp } from "../static/sharp/f.js";
import { FaceThinkingIconLight as FaceThinkingIconLightSharpDuotone, FaceThinkingIconRegular as FaceThinkingIconRegularSharpDuotone, FaceThinkingIconSolid as FaceThinkingIconSolidSharpDuotone, FaceThinkingIconThin as FaceThinkingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceThinkingIconLightClassic,
    "regular": FaceThinkingIconRegularClassic,
    "solid": FaceThinkingIconSolidClassic,
    "thin": FaceThinkingIconThinClassic,
  },
  "duotone": {
    "default": FaceThinkingIconDefaultDuotone,
    "light": FaceThinkingIconLightDuotone,
    "regular": FaceThinkingIconRegularDuotone,
    "thin": FaceThinkingIconThinDuotone,
  },
  "sharp": {
    "light": FaceThinkingIconLightSharp,
    "regular": FaceThinkingIconRegularSharp,
    "solid": FaceThinkingIconSolidSharp,
    "thin": FaceThinkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceThinkingIconLightSharpDuotone,
    "regular": FaceThinkingIconRegularSharpDuotone,
    "solid": FaceThinkingIconSolidSharpDuotone,
    "thin": FaceThinkingIconThinSharpDuotone,
  },
};

export const FaceThinkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
