import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DIconLight as DIconLightClassic, DIconRegular as DIconRegularClassic, DIconSolid as DIconSolidClassic, DIconThin as DIconThinClassic } from "../static/classic/d.js";
import { DIconLight as DIconLightDuotone, DIconRegular as DIconRegularDuotone, DIconThin as DIconThinDuotone } from "../static/duotone/d.js";
import { DIconDuoSolid as DIconDuoSolidNotdog, DIconSolid as DIconSolidNotdog } from "../static/notdog/d.js";
import { DIconLight as DIconLightSharp, DIconRegular as DIconRegularSharp, DIconSolid as DIconSolidSharp, DIconThin as DIconThinSharp } from "../static/sharp/d.js";
import { DIconLight as DIconLightSharpDuotone, DIconRegular as DIconRegularSharpDuotone, DIconThin as DIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DIconLightClassic,
    "regular": DIconRegularClassic,
    "solid": DIconSolidClassic,
    "thin": DIconThinClassic,
  },
  "duotone": {
    "light": DIconLightDuotone,
    "regular": DIconRegularDuotone,
    "thin": DIconThinDuotone,
  },
  "notdog": {
    "duo-solid": DIconDuoSolidNotdog,
    "solid": DIconSolidNotdog,
  },
  "sharp": {
    "light": DIconLightSharp,
    "regular": DIconRegularSharp,
    "solid": DIconSolidSharp,
    "thin": DIconThinSharp,
  },
  "sharp-duotone": {
    "light": DIconLightSharpDuotone,
    "regular": DIconRegularSharpDuotone,
    "thin": DIconThinSharpDuotone,
  },
};

export const DIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
