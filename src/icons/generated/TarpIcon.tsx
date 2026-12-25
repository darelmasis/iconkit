import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TarpIconLight as TarpIconLightClassic, TarpIconRegular as TarpIconRegularClassic, TarpIconSolid as TarpIconSolidClassic, TarpIconThin as TarpIconThinClassic } from "../static/classic/t.js";
import { TarpIconDefault as TarpIconDefaultDuotone, TarpIconLight as TarpIconLightDuotone, TarpIconRegular as TarpIconRegularDuotone, TarpIconThin as TarpIconThinDuotone } from "../static/duotone/t.js";
import { TarpIconLight as TarpIconLightSharp, TarpIconRegular as TarpIconRegularSharp, TarpIconSolid as TarpIconSolidSharp, TarpIconThin as TarpIconThinSharp } from "../static/sharp/t.js";
import { TarpIconLight as TarpIconLightSharpDuotone, TarpIconRegular as TarpIconRegularSharpDuotone, TarpIconSolid as TarpIconSolidSharpDuotone, TarpIconThin as TarpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TarpIconLightClassic,
    "regular": TarpIconRegularClassic,
    "solid": TarpIconSolidClassic,
    "thin": TarpIconThinClassic,
  },
  "duotone": {
    "default": TarpIconDefaultDuotone,
    "light": TarpIconLightDuotone,
    "regular": TarpIconRegularDuotone,
    "thin": TarpIconThinDuotone,
  },
  "sharp": {
    "light": TarpIconLightSharp,
    "regular": TarpIconRegularSharp,
    "solid": TarpIconSolidSharp,
    "thin": TarpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TarpIconLightSharpDuotone,
    "regular": TarpIconRegularSharpDuotone,
    "solid": TarpIconSolidSharpDuotone,
    "thin": TarpIconThinSharpDuotone,
  },
};

export const TarpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
