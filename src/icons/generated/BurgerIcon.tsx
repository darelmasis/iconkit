import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerIconLight as BurgerIconLightClassic, BurgerIconRegular as BurgerIconRegularClassic, BurgerIconSolid as BurgerIconSolidClassic, BurgerIconThin as BurgerIconThinClassic } from "../static/classic/b.js";
import { BurgerIconDefault as BurgerIconDefaultDuotone, BurgerIconLight as BurgerIconLightDuotone, BurgerIconRegular as BurgerIconRegularDuotone, BurgerIconThin as BurgerIconThinDuotone } from "../static/duotone/b.js";
import { BurgerIconDuoSolid as BurgerIconDuoSolidNotdog, BurgerIconSolid as BurgerIconSolidNotdog } from "../static/notdog/b.js";
import { BurgerIconRegular as BurgerIconRegularPixel } from "../static/pixel/b.js";
import { BurgerIconLight as BurgerIconLightSharp, BurgerIconRegular as BurgerIconRegularSharp, BurgerIconSolid as BurgerIconSolidSharp, BurgerIconThin as BurgerIconThinSharp } from "../static/sharp/b.js";
import { BurgerIconLight as BurgerIconLightSharpDuotone, BurgerIconRegular as BurgerIconRegularSharpDuotone, BurgerIconSolid as BurgerIconSolidSharpDuotone, BurgerIconThin as BurgerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BurgerIconDuoSemibold as BurgerIconDuoSemiboldUtility, BurgerIconFillSemibold as BurgerIconFillSemiboldUtility, BurgerIconSemibold as BurgerIconSemiboldUtility } from "../static/utility/b.js";
import { BurgerIconSemibold as BurgerIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerIconLightClassic,
    "regular": BurgerIconRegularClassic,
    "solid": BurgerIconSolidClassic,
    "thin": BurgerIconThinClassic,
  },
  "duotone": {
    "default": BurgerIconDefaultDuotone,
    "light": BurgerIconLightDuotone,
    "regular": BurgerIconRegularDuotone,
    "thin": BurgerIconThinDuotone,
  },
  "notdog": {
    "duo-solid": BurgerIconDuoSolidNotdog,
    "solid": BurgerIconSolidNotdog,
  },
  "pixel": {
    "regular": BurgerIconRegularPixel,
  },
  "sharp": {
    "light": BurgerIconLightSharp,
    "regular": BurgerIconRegularSharp,
    "solid": BurgerIconSolidSharp,
    "thin": BurgerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerIconLightSharpDuotone,
    "regular": BurgerIconRegularSharpDuotone,
    "solid": BurgerIconSolidSharpDuotone,
    "thin": BurgerIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BurgerIconDuoSemiboldUtility,
    "fill-semibold": BurgerIconFillSemiboldUtility,
    "semibold": BurgerIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BurgerIconSemiboldWhiteboard,
  },
};

export const BurgerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
