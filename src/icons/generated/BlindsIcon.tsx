import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlindsIconLight as BlindsIconLightClassic, BlindsIconRegular as BlindsIconRegularClassic, BlindsIconSolid as BlindsIconSolidClassic, BlindsIconThin as BlindsIconThinClassic } from "../static/classic/b.js";
import { BlindsIconDefault as BlindsIconDefaultDuotone, BlindsIconLight as BlindsIconLightDuotone, BlindsIconRegular as BlindsIconRegularDuotone, BlindsIconThin as BlindsIconThinDuotone } from "../static/duotone/b.js";
import { BlindsIconLight as BlindsIconLightSharp, BlindsIconRegular as BlindsIconRegularSharp, BlindsIconSolid as BlindsIconSolidSharp, BlindsIconThin as BlindsIconThinSharp } from "../static/sharp/b.js";
import { BlindsIconLight as BlindsIconLightSharpDuotone, BlindsIconRegular as BlindsIconRegularSharpDuotone, BlindsIconSolid as BlindsIconSolidSharpDuotone, BlindsIconThin as BlindsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlindsIconLightClassic,
    "regular": BlindsIconRegularClassic,
    "solid": BlindsIconSolidClassic,
    "thin": BlindsIconThinClassic,
  },
  "duotone": {
    "default": BlindsIconDefaultDuotone,
    "light": BlindsIconLightDuotone,
    "regular": BlindsIconRegularDuotone,
    "thin": BlindsIconThinDuotone,
  },
  "sharp": {
    "light": BlindsIconLightSharp,
    "regular": BlindsIconRegularSharp,
    "solid": BlindsIconSolidSharp,
    "thin": BlindsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlindsIconLightSharpDuotone,
    "regular": BlindsIconRegularSharpDuotone,
    "solid": BlindsIconSolidSharpDuotone,
    "thin": BlindsIconThinSharpDuotone,
  },
};

export const BlindsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
