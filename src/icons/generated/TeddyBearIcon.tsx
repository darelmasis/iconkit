import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TeddyBearIconLight as TeddyBearIconLightClassic, TeddyBearIconRegular as TeddyBearIconRegularClassic, TeddyBearIconSolid as TeddyBearIconSolidClassic, TeddyBearIconThin as TeddyBearIconThinClassic } from "../static/classic/t.js";
import { TeddyBearIconDefault as TeddyBearIconDefaultDuotone, TeddyBearIconLight as TeddyBearIconLightDuotone, TeddyBearIconRegular as TeddyBearIconRegularDuotone, TeddyBearIconThin as TeddyBearIconThinDuotone } from "../static/duotone/t.js";
import { TeddyBearIconLight as TeddyBearIconLightSharp, TeddyBearIconRegular as TeddyBearIconRegularSharp, TeddyBearIconSolid as TeddyBearIconSolidSharp, TeddyBearIconThin as TeddyBearIconThinSharp } from "../static/sharp/t.js";
import { TeddyBearIconLight as TeddyBearIconLightSharpDuotone, TeddyBearIconRegular as TeddyBearIconRegularSharpDuotone, TeddyBearIconSolid as TeddyBearIconSolidSharpDuotone, TeddyBearIconThin as TeddyBearIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TeddyBearIconLightClassic,
    "regular": TeddyBearIconRegularClassic,
    "solid": TeddyBearIconSolidClassic,
    "thin": TeddyBearIconThinClassic,
  },
  "duotone": {
    "default": TeddyBearIconDefaultDuotone,
    "light": TeddyBearIconLightDuotone,
    "regular": TeddyBearIconRegularDuotone,
    "thin": TeddyBearIconThinDuotone,
  },
  "sharp": {
    "light": TeddyBearIconLightSharp,
    "regular": TeddyBearIconRegularSharp,
    "solid": TeddyBearIconSolidSharp,
    "thin": TeddyBearIconThinSharp,
  },
  "sharp-duotone": {
    "light": TeddyBearIconLightSharpDuotone,
    "regular": TeddyBearIconRegularSharpDuotone,
    "solid": TeddyBearIconSolidSharpDuotone,
    "thin": TeddyBearIconThinSharpDuotone,
  },
};

export const TeddyBearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
