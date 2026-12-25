import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlignRightIconLight as AlignRightIconLightClassic, AlignRightIconRegular as AlignRightIconRegularClassic, AlignRightIconSolid as AlignRightIconSolidClassic, AlignRightIconThin as AlignRightIconThinClassic } from "../static/classic/a.js";
import { AlignRightIconDefault as AlignRightIconDefaultDuotone, AlignRightIconLight as AlignRightIconLightDuotone, AlignRightIconRegular as AlignRightIconRegularDuotone, AlignRightIconThin as AlignRightIconThinDuotone } from "../static/duotone/a.js";
import { AlignRightIconLight as AlignRightIconLightSharp, AlignRightIconRegular as AlignRightIconRegularSharp, AlignRightIconSolid as AlignRightIconSolidSharp, AlignRightIconThin as AlignRightIconThinSharp } from "../static/sharp/a.js";
import { AlignRightIconLight as AlignRightIconLightSharpDuotone, AlignRightIconRegular as AlignRightIconRegularSharpDuotone, AlignRightIconSolid as AlignRightIconSolidSharpDuotone, AlignRightIconThin as AlignRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlignRightIconLightClassic,
    "regular": AlignRightIconRegularClassic,
    "solid": AlignRightIconSolidClassic,
    "thin": AlignRightIconThinClassic,
  },
  "duotone": {
    "default": AlignRightIconDefaultDuotone,
    "light": AlignRightIconLightDuotone,
    "regular": AlignRightIconRegularDuotone,
    "thin": AlignRightIconThinDuotone,
  },
  "sharp": {
    "light": AlignRightIconLightSharp,
    "regular": AlignRightIconRegularSharp,
    "solid": AlignRightIconSolidSharp,
    "thin": AlignRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlignRightIconLightSharpDuotone,
    "regular": AlignRightIconRegularSharpDuotone,
    "solid": AlignRightIconSolidSharpDuotone,
    "thin": AlignRightIconThinSharpDuotone,
  },
};

export const AlignRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
