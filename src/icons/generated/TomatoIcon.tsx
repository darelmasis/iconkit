import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TomatoIconLight as TomatoIconLightClassic, TomatoIconRegular as TomatoIconRegularClassic, TomatoIconSolid as TomatoIconSolidClassic, TomatoIconThin as TomatoIconThinClassic } from "../static/classic/t.js";
import { TomatoIconDefault as TomatoIconDefaultDuotone, TomatoIconLight as TomatoIconLightDuotone, TomatoIconRegular as TomatoIconRegularDuotone, TomatoIconThin as TomatoIconThinDuotone } from "../static/duotone/t.js";
import { TomatoIconLight as TomatoIconLightSharp, TomatoIconRegular as TomatoIconRegularSharp, TomatoIconSolid as TomatoIconSolidSharp, TomatoIconThin as TomatoIconThinSharp } from "../static/sharp/t.js";
import { TomatoIconLight as TomatoIconLightSharpDuotone, TomatoIconRegular as TomatoIconRegularSharpDuotone, TomatoIconSolid as TomatoIconSolidSharpDuotone, TomatoIconThin as TomatoIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TomatoIconLightClassic,
    "regular": TomatoIconRegularClassic,
    "solid": TomatoIconSolidClassic,
    "thin": TomatoIconThinClassic,
  },
  "duotone": {
    "default": TomatoIconDefaultDuotone,
    "light": TomatoIconLightDuotone,
    "regular": TomatoIconRegularDuotone,
    "thin": TomatoIconThinDuotone,
  },
  "sharp": {
    "light": TomatoIconLightSharp,
    "regular": TomatoIconRegularSharp,
    "solid": TomatoIconSolidSharp,
    "thin": TomatoIconThinSharp,
  },
  "sharp-duotone": {
    "light": TomatoIconLightSharpDuotone,
    "regular": TomatoIconRegularSharpDuotone,
    "solid": TomatoIconSolidSharpDuotone,
    "thin": TomatoIconThinSharpDuotone,
  },
};

export const TomatoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
