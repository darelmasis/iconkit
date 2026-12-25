import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrowelIconLight as TrowelIconLightClassic, TrowelIconRegular as TrowelIconRegularClassic, TrowelIconSolid as TrowelIconSolidClassic, TrowelIconThin as TrowelIconThinClassic } from "../static/classic/t.js";
import { TrowelIconDefault as TrowelIconDefaultDuotone, TrowelIconLight as TrowelIconLightDuotone, TrowelIconRegular as TrowelIconRegularDuotone, TrowelIconThin as TrowelIconThinDuotone } from "../static/duotone/t.js";
import { TrowelIconLight as TrowelIconLightSharp, TrowelIconRegular as TrowelIconRegularSharp, TrowelIconSolid as TrowelIconSolidSharp, TrowelIconThin as TrowelIconThinSharp } from "../static/sharp/t.js";
import { TrowelIconLight as TrowelIconLightSharpDuotone, TrowelIconRegular as TrowelIconRegularSharpDuotone, TrowelIconSolid as TrowelIconSolidSharpDuotone, TrowelIconThin as TrowelIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrowelIconLightClassic,
    "regular": TrowelIconRegularClassic,
    "solid": TrowelIconSolidClassic,
    "thin": TrowelIconThinClassic,
  },
  "duotone": {
    "default": TrowelIconDefaultDuotone,
    "light": TrowelIconLightDuotone,
    "regular": TrowelIconRegularDuotone,
    "thin": TrowelIconThinDuotone,
  },
  "sharp": {
    "light": TrowelIconLightSharp,
    "regular": TrowelIconRegularSharp,
    "solid": TrowelIconSolidSharp,
    "thin": TrowelIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrowelIconLightSharpDuotone,
    "regular": TrowelIconRegularSharpDuotone,
    "solid": TrowelIconSolidSharpDuotone,
    "thin": TrowelIconThinSharpDuotone,
  },
};

export const TrowelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
