import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CupStrawIconLight as CupStrawIconLightClassic, CupStrawIconRegular as CupStrawIconRegularClassic, CupStrawIconSolid as CupStrawIconSolidClassic, CupStrawIconThin as CupStrawIconThinClassic } from "../static/classic/c.js";
import { CupStrawIconDefault as CupStrawIconDefaultDuotone, CupStrawIconLight as CupStrawIconLightDuotone, CupStrawIconRegular as CupStrawIconRegularDuotone, CupStrawIconThin as CupStrawIconThinDuotone } from "../static/duotone/c.js";
import { CupStrawIconDuoSolid as CupStrawIconDuoSolidNotdog, CupStrawIconSolid as CupStrawIconSolidNotdog } from "../static/notdog/c.js";
import { CupStrawIconLight as CupStrawIconLightSharp, CupStrawIconRegular as CupStrawIconRegularSharp, CupStrawIconSolid as CupStrawIconSolidSharp, CupStrawIconThin as CupStrawIconThinSharp } from "../static/sharp/c.js";
import { CupStrawIconLight as CupStrawIconLightSharpDuotone, CupStrawIconRegular as CupStrawIconRegularSharpDuotone, CupStrawIconSolid as CupStrawIconSolidSharpDuotone, CupStrawIconThin as CupStrawIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CupStrawIconLightClassic,
    "regular": CupStrawIconRegularClassic,
    "solid": CupStrawIconSolidClassic,
    "thin": CupStrawIconThinClassic,
  },
  "duotone": {
    "default": CupStrawIconDefaultDuotone,
    "light": CupStrawIconLightDuotone,
    "regular": CupStrawIconRegularDuotone,
    "thin": CupStrawIconThinDuotone,
  },
  "notdog": {
    "duo-solid": CupStrawIconDuoSolidNotdog,
    "solid": CupStrawIconSolidNotdog,
  },
  "sharp": {
    "light": CupStrawIconLightSharp,
    "regular": CupStrawIconRegularSharp,
    "solid": CupStrawIconSolidSharp,
    "thin": CupStrawIconThinSharp,
  },
  "sharp-duotone": {
    "light": CupStrawIconLightSharpDuotone,
    "regular": CupStrawIconRegularSharpDuotone,
    "solid": CupStrawIconSolidSharpDuotone,
    "thin": CupStrawIconThinSharpDuotone,
  },
};

export const CupStrawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
