import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GIconLight as GIconLightClassic, GIconRegular as GIconRegularClassic, GIconSolid as GIconSolidClassic, GIconThin as GIconThinClassic } from "../static/classic/g.js";
import { GIconLight as GIconLightDuotone, GIconRegular as GIconRegularDuotone, GIconThin as GIconThinDuotone } from "../static/duotone/g.js";
import { GIconDuoSolid as GIconDuoSolidNotdog, GIconSolid as GIconSolidNotdog } from "../static/notdog/g.js";
import { GIconLight as GIconLightSharp, GIconRegular as GIconRegularSharp, GIconSolid as GIconSolidSharp, GIconThin as GIconThinSharp } from "../static/sharp/g.js";
import { GIconLight as GIconLightSharpDuotone, GIconRegular as GIconRegularSharpDuotone, GIconThin as GIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GIconLightClassic,
    "regular": GIconRegularClassic,
    "solid": GIconSolidClassic,
    "thin": GIconThinClassic,
  },
  "duotone": {
    "light": GIconLightDuotone,
    "regular": GIconRegularDuotone,
    "thin": GIconThinDuotone,
  },
  "notdog": {
    "duo-solid": GIconDuoSolidNotdog,
    "solid": GIconSolidNotdog,
  },
  "sharp": {
    "light": GIconLightSharp,
    "regular": GIconRegularSharp,
    "solid": GIconSolidSharp,
    "thin": GIconThinSharp,
  },
  "sharp-duotone": {
    "light": GIconLightSharpDuotone,
    "regular": GIconRegularSharpDuotone,
    "thin": GIconThinSharpDuotone,
  },
};

export const GIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
