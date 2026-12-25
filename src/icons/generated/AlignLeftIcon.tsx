import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlignLeftIconLight as AlignLeftIconLightClassic, AlignLeftIconRegular as AlignLeftIconRegularClassic, AlignLeftIconSolid as AlignLeftIconSolidClassic, AlignLeftIconThin as AlignLeftIconThinClassic } from "../static/classic/a.js";
import { AlignLeftIconDefault as AlignLeftIconDefaultDuotone, AlignLeftIconLight as AlignLeftIconLightDuotone, AlignLeftIconRegular as AlignLeftIconRegularDuotone, AlignLeftIconThin as AlignLeftIconThinDuotone } from "../static/duotone/a.js";
import { AlignLeftIconLight as AlignLeftIconLightSharp, AlignLeftIconRegular as AlignLeftIconRegularSharp, AlignLeftIconSolid as AlignLeftIconSolidSharp, AlignLeftIconThin as AlignLeftIconThinSharp } from "../static/sharp/a.js";
import { AlignLeftIconLight as AlignLeftIconLightSharpDuotone, AlignLeftIconRegular as AlignLeftIconRegularSharpDuotone, AlignLeftIconSolid as AlignLeftIconSolidSharpDuotone, AlignLeftIconThin as AlignLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlignLeftIconLightClassic,
    "regular": AlignLeftIconRegularClassic,
    "solid": AlignLeftIconSolidClassic,
    "thin": AlignLeftIconThinClassic,
  },
  "duotone": {
    "default": AlignLeftIconDefaultDuotone,
    "light": AlignLeftIconLightDuotone,
    "regular": AlignLeftIconRegularDuotone,
    "thin": AlignLeftIconThinDuotone,
  },
  "sharp": {
    "light": AlignLeftIconLightSharp,
    "regular": AlignLeftIconRegularSharp,
    "solid": AlignLeftIconSolidSharp,
    "thin": AlignLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlignLeftIconLightSharpDuotone,
    "regular": AlignLeftIconRegularSharpDuotone,
    "solid": AlignLeftIconSolidSharpDuotone,
    "thin": AlignLeftIconThinSharpDuotone,
  },
};

export const AlignLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
