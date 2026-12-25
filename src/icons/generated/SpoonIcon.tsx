import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpoonIconLight as SpoonIconLightClassic, SpoonIconRegular as SpoonIconRegularClassic, SpoonIconSolid as SpoonIconSolidClassic, SpoonIconThin as SpoonIconThinClassic } from "../static/classic/s.js";
import { SpoonIconDefault as SpoonIconDefaultDuotone, SpoonIconLight as SpoonIconLightDuotone, SpoonIconRegular as SpoonIconRegularDuotone, SpoonIconThin as SpoonIconThinDuotone } from "../static/duotone/s.js";
import { SpoonIconLight as SpoonIconLightSharp, SpoonIconRegular as SpoonIconRegularSharp, SpoonIconSolid as SpoonIconSolidSharp, SpoonIconThin as SpoonIconThinSharp } from "../static/sharp/s.js";
import { SpoonIconLight as SpoonIconLightSharpDuotone, SpoonIconRegular as SpoonIconRegularSharpDuotone, SpoonIconSolid as SpoonIconSolidSharpDuotone, SpoonIconThin as SpoonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpoonIconLightClassic,
    "regular": SpoonIconRegularClassic,
    "solid": SpoonIconSolidClassic,
    "thin": SpoonIconThinClassic,
  },
  "duotone": {
    "default": SpoonIconDefaultDuotone,
    "light": SpoonIconLightDuotone,
    "regular": SpoonIconRegularDuotone,
    "thin": SpoonIconThinDuotone,
  },
  "sharp": {
    "light": SpoonIconLightSharp,
    "regular": SpoonIconRegularSharp,
    "solid": SpoonIconSolidSharp,
    "thin": SpoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpoonIconLightSharpDuotone,
    "regular": SpoonIconRegularSharpDuotone,
    "solid": SpoonIconSolidSharpDuotone,
    "thin": SpoonIconThinSharpDuotone,
  },
};

export const SpoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
