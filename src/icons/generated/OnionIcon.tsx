import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OnionIconLight as OnionIconLightClassic, OnionIconRegular as OnionIconRegularClassic, OnionIconSolid as OnionIconSolidClassic, OnionIconThin as OnionIconThinClassic } from "../static/classic/o.js";
import { OnionIconDefault as OnionIconDefaultDuotone, OnionIconLight as OnionIconLightDuotone, OnionIconRegular as OnionIconRegularDuotone, OnionIconThin as OnionIconThinDuotone } from "../static/duotone/o.js";
import { OnionIconLight as OnionIconLightSharp, OnionIconRegular as OnionIconRegularSharp, OnionIconSolid as OnionIconSolidSharp, OnionIconThin as OnionIconThinSharp } from "../static/sharp/o.js";
import { OnionIconLight as OnionIconLightSharpDuotone, OnionIconRegular as OnionIconRegularSharpDuotone, OnionIconSolid as OnionIconSolidSharpDuotone, OnionIconThin as OnionIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OnionIconLightClassic,
    "regular": OnionIconRegularClassic,
    "solid": OnionIconSolidClassic,
    "thin": OnionIconThinClassic,
  },
  "duotone": {
    "default": OnionIconDefaultDuotone,
    "light": OnionIconLightDuotone,
    "regular": OnionIconRegularDuotone,
    "thin": OnionIconThinDuotone,
  },
  "sharp": {
    "light": OnionIconLightSharp,
    "regular": OnionIconRegularSharp,
    "solid": OnionIconSolidSharp,
    "thin": OnionIconThinSharp,
  },
  "sharp-duotone": {
    "light": OnionIconLightSharpDuotone,
    "regular": OnionIconRegularSharpDuotone,
    "solid": OnionIconSolidSharpDuotone,
    "thin": OnionIconThinSharpDuotone,
  },
};

export const OnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
