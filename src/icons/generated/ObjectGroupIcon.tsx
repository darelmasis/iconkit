import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectGroupIconLight as ObjectGroupIconLightClassic, ObjectGroupIconRegular as ObjectGroupIconRegularClassic, ObjectGroupIconSolid as ObjectGroupIconSolidClassic, ObjectGroupIconThin as ObjectGroupIconThinClassic } from "../static/classic/o.js";
import { ObjectGroupIconDefault as ObjectGroupIconDefaultDuotone, ObjectGroupIconLight as ObjectGroupIconLightDuotone, ObjectGroupIconRegular as ObjectGroupIconRegularDuotone, ObjectGroupIconThin as ObjectGroupIconThinDuotone } from "../static/duotone/o.js";
import { ObjectGroupIconLight as ObjectGroupIconLightSharp, ObjectGroupIconRegular as ObjectGroupIconRegularSharp, ObjectGroupIconSolid as ObjectGroupIconSolidSharp, ObjectGroupIconThin as ObjectGroupIconThinSharp } from "../static/sharp/o.js";
import { ObjectGroupIconLight as ObjectGroupIconLightSharpDuotone, ObjectGroupIconRegular as ObjectGroupIconRegularSharpDuotone, ObjectGroupIconSolid as ObjectGroupIconSolidSharpDuotone, ObjectGroupIconThin as ObjectGroupIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectGroupIconLightClassic,
    "regular": ObjectGroupIconRegularClassic,
    "solid": ObjectGroupIconSolidClassic,
    "thin": ObjectGroupIconThinClassic,
  },
  "duotone": {
    "default": ObjectGroupIconDefaultDuotone,
    "light": ObjectGroupIconLightDuotone,
    "regular": ObjectGroupIconRegularDuotone,
    "thin": ObjectGroupIconThinDuotone,
  },
  "sharp": {
    "light": ObjectGroupIconLightSharp,
    "regular": ObjectGroupIconRegularSharp,
    "solid": ObjectGroupIconSolidSharp,
    "thin": ObjectGroupIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectGroupIconLightSharpDuotone,
    "regular": ObjectGroupIconRegularSharpDuotone,
    "solid": ObjectGroupIconSolidSharpDuotone,
    "thin": ObjectGroupIconThinSharpDuotone,
  },
};

export const ObjectGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
