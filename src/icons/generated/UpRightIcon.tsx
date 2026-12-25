import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpRightIconLight as UpRightIconLightClassic, UpRightIconRegular as UpRightIconRegularClassic, UpRightIconSolid as UpRightIconSolidClassic, UpRightIconThin as UpRightIconThinClassic } from "../static/classic/u.js";
import { UpRightIconDefault as UpRightIconDefaultDuotone, UpRightIconLight as UpRightIconLightDuotone, UpRightIconRegular as UpRightIconRegularDuotone, UpRightIconThin as UpRightIconThinDuotone } from "../static/duotone/u.js";
import { UpRightIconLight as UpRightIconLightSharp, UpRightIconRegular as UpRightIconRegularSharp, UpRightIconSolid as UpRightIconSolidSharp, UpRightIconThin as UpRightIconThinSharp } from "../static/sharp/u.js";
import { UpRightIconLight as UpRightIconLightSharpDuotone, UpRightIconRegular as UpRightIconRegularSharpDuotone, UpRightIconSolid as UpRightIconSolidSharpDuotone, UpRightIconThin as UpRightIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpRightIconLightClassic,
    "regular": UpRightIconRegularClassic,
    "solid": UpRightIconSolidClassic,
    "thin": UpRightIconThinClassic,
  },
  "duotone": {
    "default": UpRightIconDefaultDuotone,
    "light": UpRightIconLightDuotone,
    "regular": UpRightIconRegularDuotone,
    "thin": UpRightIconThinDuotone,
  },
  "sharp": {
    "light": UpRightIconLightSharp,
    "regular": UpRightIconRegularSharp,
    "solid": UpRightIconSolidSharp,
    "thin": UpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpRightIconLightSharpDuotone,
    "regular": UpRightIconRegularSharpDuotone,
    "solid": UpRightIconSolidSharpDuotone,
    "thin": UpRightIconThinSharpDuotone,
  },
};

export const UpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
