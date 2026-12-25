import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceMehBlankIconLight as FaceMehBlankIconLightClassic, FaceMehBlankIconRegular as FaceMehBlankIconRegularClassic, FaceMehBlankIconSolid as FaceMehBlankIconSolidClassic, FaceMehBlankIconThin as FaceMehBlankIconThinClassic } from "../static/classic/f.js";
import { FaceMehBlankIconDefault as FaceMehBlankIconDefaultDuotone, FaceMehBlankIconLight as FaceMehBlankIconLightDuotone, FaceMehBlankIconRegular as FaceMehBlankIconRegularDuotone, FaceMehBlankIconThin as FaceMehBlankIconThinDuotone } from "../static/duotone/f.js";
import { FaceMehBlankIconLight as FaceMehBlankIconLightSharp, FaceMehBlankIconRegular as FaceMehBlankIconRegularSharp, FaceMehBlankIconSolid as FaceMehBlankIconSolidSharp, FaceMehBlankIconThin as FaceMehBlankIconThinSharp } from "../static/sharp/f.js";
import { FaceMehBlankIconLight as FaceMehBlankIconLightSharpDuotone, FaceMehBlankIconRegular as FaceMehBlankIconRegularSharpDuotone, FaceMehBlankIconSolid as FaceMehBlankIconSolidSharpDuotone, FaceMehBlankIconThin as FaceMehBlankIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceMehBlankIconLightClassic,
    "regular": FaceMehBlankIconRegularClassic,
    "solid": FaceMehBlankIconSolidClassic,
    "thin": FaceMehBlankIconThinClassic,
  },
  "duotone": {
    "default": FaceMehBlankIconDefaultDuotone,
    "light": FaceMehBlankIconLightDuotone,
    "regular": FaceMehBlankIconRegularDuotone,
    "thin": FaceMehBlankIconThinDuotone,
  },
  "sharp": {
    "light": FaceMehBlankIconLightSharp,
    "regular": FaceMehBlankIconRegularSharp,
    "solid": FaceMehBlankIconSolidSharp,
    "thin": FaceMehBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceMehBlankIconLightSharpDuotone,
    "regular": FaceMehBlankIconRegularSharpDuotone,
    "solid": FaceMehBlankIconSolidSharpDuotone,
    "thin": FaceMehBlankIconThinSharpDuotone,
  },
};

export const FaceMehBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
