import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlockIconLight as BlockIconLightClassic, BlockIconRegular as BlockIconRegularClassic, BlockIconSolid as BlockIconSolidClassic, BlockIconThin as BlockIconThinClassic } from "../static/classic/b.js";
import { BlockIconDefault as BlockIconDefaultDuotone, BlockIconLight as BlockIconLightDuotone, BlockIconRegular as BlockIconRegularDuotone, BlockIconThin as BlockIconThinDuotone } from "../static/duotone/b.js";
import { BlockIconLight as BlockIconLightSharp, BlockIconRegular as BlockIconRegularSharp, BlockIconSolid as BlockIconSolidSharp, BlockIconThin as BlockIconThinSharp } from "../static/sharp/b.js";
import { BlockIconLight as BlockIconLightSharpDuotone, BlockIconRegular as BlockIconRegularSharpDuotone, BlockIconSolid as BlockIconSolidSharpDuotone, BlockIconThin as BlockIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlockIconLightClassic,
    "regular": BlockIconRegularClassic,
    "solid": BlockIconSolidClassic,
    "thin": BlockIconThinClassic,
  },
  "duotone": {
    "default": BlockIconDefaultDuotone,
    "light": BlockIconLightDuotone,
    "regular": BlockIconRegularDuotone,
    "thin": BlockIconThinDuotone,
  },
  "sharp": {
    "light": BlockIconLightSharp,
    "regular": BlockIconRegularSharp,
    "solid": BlockIconSolidSharp,
    "thin": BlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlockIconLightSharpDuotone,
    "regular": BlockIconRegularSharpDuotone,
    "solid": BlockIconSolidSharpDuotone,
    "thin": BlockIconThinSharpDuotone,
  },
};

export const BlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
