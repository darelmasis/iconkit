import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurkeyIconLight as TurkeyIconLightClassic, TurkeyIconRegular as TurkeyIconRegularClassic, TurkeyIconSolid as TurkeyIconSolidClassic, TurkeyIconThin as TurkeyIconThinClassic } from "../static/classic/t.js";
import { TurkeyIconDefault as TurkeyIconDefaultDuotone, TurkeyIconLight as TurkeyIconLightDuotone, TurkeyIconRegular as TurkeyIconRegularDuotone, TurkeyIconThin as TurkeyIconThinDuotone } from "../static/duotone/t.js";
import { TurkeyIconLight as TurkeyIconLightSharp, TurkeyIconRegular as TurkeyIconRegularSharp, TurkeyIconSolid as TurkeyIconSolidSharp, TurkeyIconThin as TurkeyIconThinSharp } from "../static/sharp/t.js";
import { TurkeyIconLight as TurkeyIconLightSharpDuotone, TurkeyIconRegular as TurkeyIconRegularSharpDuotone, TurkeyIconSolid as TurkeyIconSolidSharpDuotone, TurkeyIconThin as TurkeyIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurkeyIconLightClassic,
    "regular": TurkeyIconRegularClassic,
    "solid": TurkeyIconSolidClassic,
    "thin": TurkeyIconThinClassic,
  },
  "duotone": {
    "default": TurkeyIconDefaultDuotone,
    "light": TurkeyIconLightDuotone,
    "regular": TurkeyIconRegularDuotone,
    "thin": TurkeyIconThinDuotone,
  },
  "sharp": {
    "light": TurkeyIconLightSharp,
    "regular": TurkeyIconRegularSharp,
    "solid": TurkeyIconSolidSharp,
    "thin": TurkeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurkeyIconLightSharpDuotone,
    "regular": TurkeyIconRegularSharpDuotone,
    "solid": TurkeyIconSolidSharpDuotone,
    "thin": TurkeyIconThinSharpDuotone,
  },
};

export const TurkeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
