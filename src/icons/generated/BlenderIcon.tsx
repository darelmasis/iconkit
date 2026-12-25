import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlenderIconLight as BlenderIconLightClassic, BlenderIconRegular as BlenderIconRegularClassic, BlenderIconSolid as BlenderIconSolidClassic, BlenderIconThin as BlenderIconThinClassic } from "../static/classic/b.js";
import { BlenderIconDefault as BlenderIconDefaultDuotone, BlenderIconLight as BlenderIconLightDuotone, BlenderIconRegular as BlenderIconRegularDuotone, BlenderIconThin as BlenderIconThinDuotone } from "../static/duotone/b.js";
import { BlenderIconLight as BlenderIconLightSharp, BlenderIconRegular as BlenderIconRegularSharp, BlenderIconSolid as BlenderIconSolidSharp, BlenderIconThin as BlenderIconThinSharp } from "../static/sharp/b.js";
import { BlenderIconLight as BlenderIconLightSharpDuotone, BlenderIconRegular as BlenderIconRegularSharpDuotone, BlenderIconSolid as BlenderIconSolidSharpDuotone, BlenderIconThin as BlenderIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlenderIconLightClassic,
    "regular": BlenderIconRegularClassic,
    "solid": BlenderIconSolidClassic,
    "thin": BlenderIconThinClassic,
  },
  "duotone": {
    "default": BlenderIconDefaultDuotone,
    "light": BlenderIconLightDuotone,
    "regular": BlenderIconRegularDuotone,
    "thin": BlenderIconThinDuotone,
  },
  "sharp": {
    "light": BlenderIconLightSharp,
    "regular": BlenderIconRegularSharp,
    "solid": BlenderIconSolidSharp,
    "thin": BlenderIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlenderIconLightSharpDuotone,
    "regular": BlenderIconRegularSharpDuotone,
    "solid": BlenderIconSolidSharpDuotone,
    "thin": BlenderIconThinSharpDuotone,
  },
};

export const BlenderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
