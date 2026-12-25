import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TripleChevronsRightIconLight as TripleChevronsRightIconLightClassic, TripleChevronsRightIconRegular as TripleChevronsRightIconRegularClassic, TripleChevronsRightIconSolid as TripleChevronsRightIconSolidClassic, TripleChevronsRightIconThin as TripleChevronsRightIconThinClassic } from "../static/classic/t.js";
import { TripleChevronsRightIconDefault as TripleChevronsRightIconDefaultDuotone, TripleChevronsRightIconLight as TripleChevronsRightIconLightDuotone, TripleChevronsRightIconRegular as TripleChevronsRightIconRegularDuotone, TripleChevronsRightIconThin as TripleChevronsRightIconThinDuotone } from "../static/duotone/t.js";
import { TripleChevronsRightIconLight as TripleChevronsRightIconLightSharp, TripleChevronsRightIconRegular as TripleChevronsRightIconRegularSharp, TripleChevronsRightIconSolid as TripleChevronsRightIconSolidSharp, TripleChevronsRightIconThin as TripleChevronsRightIconThinSharp } from "../static/sharp/t.js";
import { TripleChevronsRightIconLight as TripleChevronsRightIconLightSharpDuotone, TripleChevronsRightIconRegular as TripleChevronsRightIconRegularSharpDuotone, TripleChevronsRightIconSolid as TripleChevronsRightIconSolidSharpDuotone, TripleChevronsRightIconThin as TripleChevronsRightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TripleChevronsRightIconLightClassic,
    "regular": TripleChevronsRightIconRegularClassic,
    "solid": TripleChevronsRightIconSolidClassic,
    "thin": TripleChevronsRightIconThinClassic,
  },
  "duotone": {
    "default": TripleChevronsRightIconDefaultDuotone,
    "light": TripleChevronsRightIconLightDuotone,
    "regular": TripleChevronsRightIconRegularDuotone,
    "thin": TripleChevronsRightIconThinDuotone,
  },
  "sharp": {
    "light": TripleChevronsRightIconLightSharp,
    "regular": TripleChevronsRightIconRegularSharp,
    "solid": TripleChevronsRightIconSolidSharp,
    "thin": TripleChevronsRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TripleChevronsRightIconLightSharpDuotone,
    "regular": TripleChevronsRightIconRegularSharpDuotone,
    "solid": TripleChevronsRightIconSolidSharpDuotone,
    "thin": TripleChevronsRightIconThinSharpDuotone,
  },
};

export const TripleChevronsRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
