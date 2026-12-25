import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TapeIconLight as TapeIconLightClassic, TapeIconRegular as TapeIconRegularClassic, TapeIconSolid as TapeIconSolidClassic, TapeIconThin as TapeIconThinClassic } from "../static/classic/t.js";
import { TapeIconDefault as TapeIconDefaultDuotone, TapeIconLight as TapeIconLightDuotone, TapeIconRegular as TapeIconRegularDuotone, TapeIconThin as TapeIconThinDuotone } from "../static/duotone/t.js";
import { TapeIconLight as TapeIconLightSharp, TapeIconRegular as TapeIconRegularSharp, TapeIconSolid as TapeIconSolidSharp, TapeIconThin as TapeIconThinSharp } from "../static/sharp/t.js";
import { TapeIconLight as TapeIconLightSharpDuotone, TapeIconRegular as TapeIconRegularSharpDuotone, TapeIconSolid as TapeIconSolidSharpDuotone, TapeIconThin as TapeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TapeIconLightClassic,
    "regular": TapeIconRegularClassic,
    "solid": TapeIconSolidClassic,
    "thin": TapeIconThinClassic,
  },
  "duotone": {
    "default": TapeIconDefaultDuotone,
    "light": TapeIconLightDuotone,
    "regular": TapeIconRegularDuotone,
    "thin": TapeIconThinDuotone,
  },
  "sharp": {
    "light": TapeIconLightSharp,
    "regular": TapeIconRegularSharp,
    "solid": TapeIconSolidSharp,
    "thin": TapeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TapeIconLightSharpDuotone,
    "regular": TapeIconRegularSharpDuotone,
    "solid": TapeIconSolidSharpDuotone,
    "thin": TapeIconThinSharpDuotone,
  },
};

export const TapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
