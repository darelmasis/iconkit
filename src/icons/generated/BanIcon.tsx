import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BanIconLight as BanIconLightClassic, BanIconRegular as BanIconRegularClassic, BanIconSolid as BanIconSolidClassic, BanIconThin as BanIconThinClassic } from "../static/classic/b.js";
import { BanIconDefault as BanIconDefaultDuotone, BanIconLight as BanIconLightDuotone, BanIconRegular as BanIconRegularDuotone, BanIconThin as BanIconThinDuotone } from "../static/duotone/b.js";
import { BanIconDuoSolid as BanIconDuoSolidNotdog, BanIconSolid as BanIconSolidNotdog } from "../static/notdog/b.js";
import { BanIconLight as BanIconLightSharp, BanIconRegular as BanIconRegularSharp, BanIconSolid as BanIconSolidSharp, BanIconThin as BanIconThinSharp } from "../static/sharp/b.js";
import { BanIconLight as BanIconLightSharpDuotone, BanIconRegular as BanIconRegularSharpDuotone, BanIconSolid as BanIconSolidSharpDuotone, BanIconThin as BanIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BanIconLightClassic,
    "regular": BanIconRegularClassic,
    "solid": BanIconSolidClassic,
    "thin": BanIconThinClassic,
  },
  "duotone": {
    "default": BanIconDefaultDuotone,
    "light": BanIconLightDuotone,
    "regular": BanIconRegularDuotone,
    "thin": BanIconThinDuotone,
  },
  "notdog": {
    "duo-solid": BanIconDuoSolidNotdog,
    "solid": BanIconSolidNotdog,
  },
  "sharp": {
    "light": BanIconLightSharp,
    "regular": BanIconRegularSharp,
    "solid": BanIconSolidSharp,
    "thin": BanIconThinSharp,
  },
  "sharp-duotone": {
    "light": BanIconLightSharpDuotone,
    "regular": BanIconRegularSharpDuotone,
    "solid": BanIconSolidSharpDuotone,
    "thin": BanIconThinSharpDuotone,
  },
};

export const BanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
