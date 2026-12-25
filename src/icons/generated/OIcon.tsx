import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OIconLight as OIconLightClassic, OIconRegular as OIconRegularClassic, OIconSolid as OIconSolidClassic, OIconThin as OIconThinClassic } from "../static/classic/o.js";
import { OIconLight as OIconLightDuotone, OIconRegular as OIconRegularDuotone, OIconThin as OIconThinDuotone } from "../static/duotone/o.js";
import { OIconDuoSolid as OIconDuoSolidNotdog, OIconSolid as OIconSolidNotdog } from "../static/notdog/o.js";
import { OIconLight as OIconLightSharp, OIconRegular as OIconRegularSharp, OIconSolid as OIconSolidSharp, OIconThin as OIconThinSharp } from "../static/sharp/o.js";
import { OIconLight as OIconLightSharpDuotone, OIconRegular as OIconRegularSharpDuotone, OIconThin as OIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OIconLightClassic,
    "regular": OIconRegularClassic,
    "solid": OIconSolidClassic,
    "thin": OIconThinClassic,
  },
  "duotone": {
    "light": OIconLightDuotone,
    "regular": OIconRegularDuotone,
    "thin": OIconThinDuotone,
  },
  "notdog": {
    "duo-solid": OIconDuoSolidNotdog,
    "solid": OIconSolidNotdog,
  },
  "sharp": {
    "light": OIconLightSharp,
    "regular": OIconRegularSharp,
    "solid": OIconSolidSharp,
    "thin": OIconThinSharp,
  },
  "sharp-duotone": {
    "light": OIconLightSharpDuotone,
    "regular": OIconRegularSharpDuotone,
    "thin": OIconThinSharpDuotone,
  },
};

export const OIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
