import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PIconLight as PIconLightClassic, PIconRegular as PIconRegularClassic, PIconSolid as PIconSolidClassic, PIconThin as PIconThinClassic } from "../static/classic/p.js";
import { PIconLight as PIconLightDuotone, PIconRegular as PIconRegularDuotone, PIconThin as PIconThinDuotone } from "../static/duotone/p.js";
import { PIconLight as PIconLightSharp, PIconRegular as PIconRegularSharp, PIconSolid as PIconSolidSharp, PIconThin as PIconThinSharp } from "../static/sharp/p.js";
import { PIconLight as PIconLightSharpDuotone, PIconRegular as PIconRegularSharpDuotone, PIconThin as PIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PIconLightClassic,
    "regular": PIconRegularClassic,
    "solid": PIconSolidClassic,
    "thin": PIconThinClassic,
  },
  "duotone": {
    "light": PIconLightDuotone,
    "regular": PIconRegularDuotone,
    "thin": PIconThinDuotone,
  },
  "sharp": {
    "light": PIconLightSharp,
    "regular": PIconRegularSharp,
    "solid": PIconSolidSharp,
    "thin": PIconThinSharp,
  },
  "sharp-duotone": {
    "light": PIconLightSharpDuotone,
    "regular": PIconRegularSharpDuotone,
    "thin": PIconThinSharpDuotone,
  },
};

export const PIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
