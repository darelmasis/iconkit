import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NIconLight as NIconLightClassic, NIconRegular as NIconRegularClassic, NIconSolid as NIconSolidClassic, NIconThin as NIconThinClassic } from "../static/classic/n.js";
import { NIconLight as NIconLightDuotone, NIconRegular as NIconRegularDuotone, NIconThin as NIconThinDuotone } from "../static/duotone/n.js";
import { NIconDuoSolid as NIconDuoSolidNotdog, NIconSolid as NIconSolidNotdog } from "../static/notdog/n.js";
import { NIconLight as NIconLightSharp, NIconRegular as NIconRegularSharp, NIconSolid as NIconSolidSharp, NIconThin as NIconThinSharp } from "../static/sharp/n.js";
import { NIconLight as NIconLightSharpDuotone, NIconRegular as NIconRegularSharpDuotone, NIconThin as NIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NIconLightClassic,
    "regular": NIconRegularClassic,
    "solid": NIconSolidClassic,
    "thin": NIconThinClassic,
  },
  "duotone": {
    "light": NIconLightDuotone,
    "regular": NIconRegularDuotone,
    "thin": NIconThinDuotone,
  },
  "notdog": {
    "duo-solid": NIconDuoSolidNotdog,
    "solid": NIconSolidNotdog,
  },
  "sharp": {
    "light": NIconLightSharp,
    "regular": NIconRegularSharp,
    "solid": NIconSolidSharp,
    "thin": NIconThinSharp,
  },
  "sharp-duotone": {
    "light": NIconLightSharpDuotone,
    "regular": NIconRegularSharpDuotone,
    "thin": NIconThinSharpDuotone,
  },
};

export const NIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
