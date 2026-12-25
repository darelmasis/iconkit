import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HanukiahIconLight as HanukiahIconLightClassic, HanukiahIconRegular as HanukiahIconRegularClassic, HanukiahIconSolid as HanukiahIconSolidClassic, HanukiahIconThin as HanukiahIconThinClassic } from "../static/classic/h.js";
import { HanukiahIconDefault as HanukiahIconDefaultDuotone, HanukiahIconLight as HanukiahIconLightDuotone, HanukiahIconRegular as HanukiahIconRegularDuotone, HanukiahIconThin as HanukiahIconThinDuotone } from "../static/duotone/h.js";
import { HanukiahIconLight as HanukiahIconLightSharp, HanukiahIconRegular as HanukiahIconRegularSharp, HanukiahIconSolid as HanukiahIconSolidSharp, HanukiahIconThin as HanukiahIconThinSharp } from "../static/sharp/h.js";
import { HanukiahIconLight as HanukiahIconLightSharpDuotone, HanukiahIconRegular as HanukiahIconRegularSharpDuotone, HanukiahIconSolid as HanukiahIconSolidSharpDuotone, HanukiahIconThin as HanukiahIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HanukiahIconLightClassic,
    "regular": HanukiahIconRegularClassic,
    "solid": HanukiahIconSolidClassic,
    "thin": HanukiahIconThinClassic,
  },
  "duotone": {
    "default": HanukiahIconDefaultDuotone,
    "light": HanukiahIconLightDuotone,
    "regular": HanukiahIconRegularDuotone,
    "thin": HanukiahIconThinDuotone,
  },
  "sharp": {
    "light": HanukiahIconLightSharp,
    "regular": HanukiahIconRegularSharp,
    "solid": HanukiahIconSolidSharp,
    "thin": HanukiahIconThinSharp,
  },
  "sharp-duotone": {
    "light": HanukiahIconLightSharpDuotone,
    "regular": HanukiahIconRegularSharpDuotone,
    "solid": HanukiahIconSolidSharpDuotone,
    "thin": HanukiahIconThinSharpDuotone,
  },
};

export const HanukiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
