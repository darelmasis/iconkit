import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbtackAngleIconLight as ThumbtackAngleIconLightClassic, ThumbtackAngleIconRegular as ThumbtackAngleIconRegularClassic, ThumbtackAngleIconSolid as ThumbtackAngleIconSolidClassic, ThumbtackAngleIconThin as ThumbtackAngleIconThinClassic } from "../static/classic/t.js";
import { ThumbtackAngleIconDefault as ThumbtackAngleIconDefaultDuotone, ThumbtackAngleIconLight as ThumbtackAngleIconLightDuotone, ThumbtackAngleIconRegular as ThumbtackAngleIconRegularDuotone, ThumbtackAngleIconThin as ThumbtackAngleIconThinDuotone } from "../static/duotone/t.js";
import { ThumbtackAngleIconLight as ThumbtackAngleIconLightSharp, ThumbtackAngleIconRegular as ThumbtackAngleIconRegularSharp, ThumbtackAngleIconSolid as ThumbtackAngleIconSolidSharp, ThumbtackAngleIconThin as ThumbtackAngleIconThinSharp } from "../static/sharp/t.js";
import { ThumbtackAngleIconLight as ThumbtackAngleIconLightSharpDuotone, ThumbtackAngleIconRegular as ThumbtackAngleIconRegularSharpDuotone, ThumbtackAngleIconSolid as ThumbtackAngleIconSolidSharpDuotone, ThumbtackAngleIconThin as ThumbtackAngleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThumbtackAngleIconLightClassic,
    "regular": ThumbtackAngleIconRegularClassic,
    "solid": ThumbtackAngleIconSolidClassic,
    "thin": ThumbtackAngleIconThinClassic,
  },
  "duotone": {
    "default": ThumbtackAngleIconDefaultDuotone,
    "light": ThumbtackAngleIconLightDuotone,
    "regular": ThumbtackAngleIconRegularDuotone,
    "thin": ThumbtackAngleIconThinDuotone,
  },
  "sharp": {
    "light": ThumbtackAngleIconLightSharp,
    "regular": ThumbtackAngleIconRegularSharp,
    "solid": ThumbtackAngleIconSolidSharp,
    "thin": ThumbtackAngleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbtackAngleIconLightSharpDuotone,
    "regular": ThumbtackAngleIconRegularSharpDuotone,
    "solid": ThumbtackAngleIconSolidSharpDuotone,
    "thin": ThumbtackAngleIconThinSharpDuotone,
  },
};

export const ThumbtackAngleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
