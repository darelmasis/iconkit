import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FeatherAltIconLight as FeatherAltIconLightClassic, FeatherAltIconRegular as FeatherAltIconRegularClassic, FeatherAltIconSolid as FeatherAltIconSolidClassic, FeatherAltIconThin as FeatherAltIconThinClassic } from "../static/classic/f.js";
import { FeatherAltIconDefault as FeatherAltIconDefaultDuotone, FeatherAltIconLight as FeatherAltIconLightDuotone, FeatherAltIconRegular as FeatherAltIconRegularDuotone, FeatherAltIconThin as FeatherAltIconThinDuotone } from "../static/duotone/f.js";
import { FeatherAltIconLight as FeatherAltIconLightSharp, FeatherAltIconRegular as FeatherAltIconRegularSharp, FeatherAltIconSolid as FeatherAltIconSolidSharp, FeatherAltIconThin as FeatherAltIconThinSharp } from "../static/sharp/f.js";
import { FeatherAltIconLight as FeatherAltIconLightSharpDuotone, FeatherAltIconRegular as FeatherAltIconRegularSharpDuotone, FeatherAltIconSolid as FeatherAltIconSolidSharpDuotone, FeatherAltIconThin as FeatherAltIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FeatherAltIconLightClassic,
    "regular": FeatherAltIconRegularClassic,
    "solid": FeatherAltIconSolidClassic,
    "thin": FeatherAltIconThinClassic,
  },
  "duotone": {
    "default": FeatherAltIconDefaultDuotone,
    "light": FeatherAltIconLightDuotone,
    "regular": FeatherAltIconRegularDuotone,
    "thin": FeatherAltIconThinDuotone,
  },
  "sharp": {
    "light": FeatherAltIconLightSharp,
    "regular": FeatherAltIconRegularSharp,
    "solid": FeatherAltIconSolidSharp,
    "thin": FeatherAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": FeatherAltIconLightSharpDuotone,
    "regular": FeatherAltIconRegularSharpDuotone,
    "solid": FeatherAltIconSolidSharpDuotone,
    "thin": FeatherAltIconThinSharpDuotone,
  },
};

export const FeatherAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
