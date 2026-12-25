import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GripDotsVerticalIconLight as GripDotsVerticalIconLightClassic, GripDotsVerticalIconRegular as GripDotsVerticalIconRegularClassic, GripDotsVerticalIconSolid as GripDotsVerticalIconSolidClassic, GripDotsVerticalIconThin as GripDotsVerticalIconThinClassic } from "../static/classic/g.js";
import { GripDotsVerticalIconDefault as GripDotsVerticalIconDefaultDuotone, GripDotsVerticalIconLight as GripDotsVerticalIconLightDuotone, GripDotsVerticalIconRegular as GripDotsVerticalIconRegularDuotone, GripDotsVerticalIconThin as GripDotsVerticalIconThinDuotone } from "../static/duotone/g.js";
import { GripDotsVerticalIconLight as GripDotsVerticalIconLightSharp, GripDotsVerticalIconRegular as GripDotsVerticalIconRegularSharp, GripDotsVerticalIconSolid as GripDotsVerticalIconSolidSharp, GripDotsVerticalIconThin as GripDotsVerticalIconThinSharp } from "../static/sharp/g.js";
import { GripDotsVerticalIconLight as GripDotsVerticalIconLightSharpDuotone, GripDotsVerticalIconRegular as GripDotsVerticalIconRegularSharpDuotone, GripDotsVerticalIconSolid as GripDotsVerticalIconSolidSharpDuotone, GripDotsVerticalIconThin as GripDotsVerticalIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GripDotsVerticalIconLightClassic,
    "regular": GripDotsVerticalIconRegularClassic,
    "solid": GripDotsVerticalIconSolidClassic,
    "thin": GripDotsVerticalIconThinClassic,
  },
  "duotone": {
    "default": GripDotsVerticalIconDefaultDuotone,
    "light": GripDotsVerticalIconLightDuotone,
    "regular": GripDotsVerticalIconRegularDuotone,
    "thin": GripDotsVerticalIconThinDuotone,
  },
  "sharp": {
    "light": GripDotsVerticalIconLightSharp,
    "regular": GripDotsVerticalIconRegularSharp,
    "solid": GripDotsVerticalIconSolidSharp,
    "thin": GripDotsVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": GripDotsVerticalIconLightSharpDuotone,
    "regular": GripDotsVerticalIconRegularSharpDuotone,
    "solid": GripDotsVerticalIconSolidSharpDuotone,
    "thin": GripDotsVerticalIconThinSharpDuotone,
  },
};

export const GripDotsVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
