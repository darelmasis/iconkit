import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlindsOpenIconLight as BlindsOpenIconLightClassic, BlindsOpenIconRegular as BlindsOpenIconRegularClassic, BlindsOpenIconSolid as BlindsOpenIconSolidClassic, BlindsOpenIconThin as BlindsOpenIconThinClassic } from "../static/classic/b.js";
import { BlindsOpenIconDefault as BlindsOpenIconDefaultDuotone, BlindsOpenIconLight as BlindsOpenIconLightDuotone, BlindsOpenIconRegular as BlindsOpenIconRegularDuotone, BlindsOpenIconThin as BlindsOpenIconThinDuotone } from "../static/duotone/b.js";
import { BlindsOpenIconLight as BlindsOpenIconLightSharp, BlindsOpenIconRegular as BlindsOpenIconRegularSharp, BlindsOpenIconSolid as BlindsOpenIconSolidSharp, BlindsOpenIconThin as BlindsOpenIconThinSharp } from "../static/sharp/b.js";
import { BlindsOpenIconLight as BlindsOpenIconLightSharpDuotone, BlindsOpenIconRegular as BlindsOpenIconRegularSharpDuotone, BlindsOpenIconSolid as BlindsOpenIconSolidSharpDuotone, BlindsOpenIconThin as BlindsOpenIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlindsOpenIconLightClassic,
    "regular": BlindsOpenIconRegularClassic,
    "solid": BlindsOpenIconSolidClassic,
    "thin": BlindsOpenIconThinClassic,
  },
  "duotone": {
    "default": BlindsOpenIconDefaultDuotone,
    "light": BlindsOpenIconLightDuotone,
    "regular": BlindsOpenIconRegularDuotone,
    "thin": BlindsOpenIconThinDuotone,
  },
  "sharp": {
    "light": BlindsOpenIconLightSharp,
    "regular": BlindsOpenIconRegularSharp,
    "solid": BlindsOpenIconSolidSharp,
    "thin": BlindsOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlindsOpenIconLightSharpDuotone,
    "regular": BlindsOpenIconRegularSharpDuotone,
    "solid": BlindsOpenIconSolidSharpDuotone,
    "thin": BlindsOpenIconThinSharpDuotone,
  },
};

export const BlindsOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
