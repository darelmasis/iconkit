import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TIconLight as TIconLightClassic, TIconRegular as TIconRegularClassic, TIconSolid as TIconSolidClassic, TIconThin as TIconThinClassic } from "../static/classic/t.js";
import { TIconLight as TIconLightDuotone, TIconRegular as TIconRegularDuotone, TIconThin as TIconThinDuotone } from "../static/duotone/t.js";
import { TIconDuoSolid as TIconDuoSolidNotdog, TIconSolid as TIconSolidNotdog } from "../static/notdog/t.js";
import { TIconLight as TIconLightSharp, TIconRegular as TIconRegularSharp, TIconSolid as TIconSolidSharp, TIconThin as TIconThinSharp } from "../static/sharp/t.js";
import { TIconLight as TIconLightSharpDuotone, TIconRegular as TIconRegularSharpDuotone, TIconThin as TIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TIconLightClassic,
    "regular": TIconRegularClassic,
    "solid": TIconSolidClassic,
    "thin": TIconThinClassic,
  },
  "duotone": {
    "light": TIconLightDuotone,
    "regular": TIconRegularDuotone,
    "thin": TIconThinDuotone,
  },
  "notdog": {
    "duo-solid": TIconDuoSolidNotdog,
    "solid": TIconSolidNotdog,
  },
  "sharp": {
    "light": TIconLightSharp,
    "regular": TIconRegularSharp,
    "solid": TIconSolidSharp,
    "thin": TIconThinSharp,
  },
  "sharp-duotone": {
    "light": TIconLightSharpDuotone,
    "regular": TIconRegularSharpDuotone,
    "thin": TIconThinSharpDuotone,
  },
};

export const TIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
