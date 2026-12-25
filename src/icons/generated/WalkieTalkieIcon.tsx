import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WalkieTalkieIconLight as WalkieTalkieIconLightClassic, WalkieTalkieIconRegular as WalkieTalkieIconRegularClassic, WalkieTalkieIconSolid as WalkieTalkieIconSolidClassic, WalkieTalkieIconThin as WalkieTalkieIconThinClassic } from "../static/classic/w.js";
import { WalkieTalkieIconDefault as WalkieTalkieIconDefaultDuotone, WalkieTalkieIconLight as WalkieTalkieIconLightDuotone, WalkieTalkieIconRegular as WalkieTalkieIconRegularDuotone, WalkieTalkieIconThin as WalkieTalkieIconThinDuotone } from "../static/duotone/w.js";
import { WalkieTalkieIconLight as WalkieTalkieIconLightSharp, WalkieTalkieIconRegular as WalkieTalkieIconRegularSharp, WalkieTalkieIconSolid as WalkieTalkieIconSolidSharp, WalkieTalkieIconThin as WalkieTalkieIconThinSharp } from "../static/sharp/w.js";
import { WalkieTalkieIconLight as WalkieTalkieIconLightSharpDuotone, WalkieTalkieIconRegular as WalkieTalkieIconRegularSharpDuotone, WalkieTalkieIconSolid as WalkieTalkieIconSolidSharpDuotone, WalkieTalkieIconThin as WalkieTalkieIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WalkieTalkieIconLightClassic,
    "regular": WalkieTalkieIconRegularClassic,
    "solid": WalkieTalkieIconSolidClassic,
    "thin": WalkieTalkieIconThinClassic,
  },
  "duotone": {
    "default": WalkieTalkieIconDefaultDuotone,
    "light": WalkieTalkieIconLightDuotone,
    "regular": WalkieTalkieIconRegularDuotone,
    "thin": WalkieTalkieIconThinDuotone,
  },
  "sharp": {
    "light": WalkieTalkieIconLightSharp,
    "regular": WalkieTalkieIconRegularSharp,
    "solid": WalkieTalkieIconSolidSharp,
    "thin": WalkieTalkieIconThinSharp,
  },
  "sharp-duotone": {
    "light": WalkieTalkieIconLightSharpDuotone,
    "regular": WalkieTalkieIconRegularSharpDuotone,
    "solid": WalkieTalkieIconSolidSharpDuotone,
    "thin": WalkieTalkieIconThinSharpDuotone,
  },
};

export const WalkieTalkieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
