import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentCircusIconLight as TentCircusIconLightClassic, TentCircusIconRegular as TentCircusIconRegularClassic, TentCircusIconSolid as TentCircusIconSolidClassic, TentCircusIconThin as TentCircusIconThinClassic } from "../static/classic/t.js";
import { TentCircusIconDefault as TentCircusIconDefaultDuotone, TentCircusIconLight as TentCircusIconLightDuotone, TentCircusIconRegular as TentCircusIconRegularDuotone, TentCircusIconThin as TentCircusIconThinDuotone } from "../static/duotone/t.js";
import { TentCircusIconLight as TentCircusIconLightSharp, TentCircusIconRegular as TentCircusIconRegularSharp, TentCircusIconSolid as TentCircusIconSolidSharp, TentCircusIconThin as TentCircusIconThinSharp } from "../static/sharp/t.js";
import { TentCircusIconLight as TentCircusIconLightSharpDuotone, TentCircusIconRegular as TentCircusIconRegularSharpDuotone, TentCircusIconSolid as TentCircusIconSolidSharpDuotone, TentCircusIconThin as TentCircusIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentCircusIconLightClassic,
    "regular": TentCircusIconRegularClassic,
    "solid": TentCircusIconSolidClassic,
    "thin": TentCircusIconThinClassic,
  },
  "duotone": {
    "default": TentCircusIconDefaultDuotone,
    "light": TentCircusIconLightDuotone,
    "regular": TentCircusIconRegularDuotone,
    "thin": TentCircusIconThinDuotone,
  },
  "sharp": {
    "light": TentCircusIconLightSharp,
    "regular": TentCircusIconRegularSharp,
    "solid": TentCircusIconSolidSharp,
    "thin": TentCircusIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentCircusIconLightSharpDuotone,
    "regular": TentCircusIconRegularSharpDuotone,
    "solid": TentCircusIconSolidSharpDuotone,
    "thin": TentCircusIconThinSharpDuotone,
  },
};

export const TentCircusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
