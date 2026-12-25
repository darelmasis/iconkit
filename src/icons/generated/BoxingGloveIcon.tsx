import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxingGloveIconLight as BoxingGloveIconLightClassic, BoxingGloveIconRegular as BoxingGloveIconRegularClassic, BoxingGloveIconSolid as BoxingGloveIconSolidClassic, BoxingGloveIconThin as BoxingGloveIconThinClassic } from "../static/classic/b.js";
import { BoxingGloveIconDefault as BoxingGloveIconDefaultDuotone, BoxingGloveIconLight as BoxingGloveIconLightDuotone, BoxingGloveIconRegular as BoxingGloveIconRegularDuotone, BoxingGloveIconThin as BoxingGloveIconThinDuotone } from "../static/duotone/b.js";
import { BoxingGloveIconLight as BoxingGloveIconLightSharp, BoxingGloveIconRegular as BoxingGloveIconRegularSharp, BoxingGloveIconSolid as BoxingGloveIconSolidSharp, BoxingGloveIconThin as BoxingGloveIconThinSharp } from "../static/sharp/b.js";
import { BoxingGloveIconLight as BoxingGloveIconLightSharpDuotone, BoxingGloveIconRegular as BoxingGloveIconRegularSharpDuotone, BoxingGloveIconSolid as BoxingGloveIconSolidSharpDuotone, BoxingGloveIconThin as BoxingGloveIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxingGloveIconLightClassic,
    "regular": BoxingGloveIconRegularClassic,
    "solid": BoxingGloveIconSolidClassic,
    "thin": BoxingGloveIconThinClassic,
  },
  "duotone": {
    "default": BoxingGloveIconDefaultDuotone,
    "light": BoxingGloveIconLightDuotone,
    "regular": BoxingGloveIconRegularDuotone,
    "thin": BoxingGloveIconThinDuotone,
  },
  "sharp": {
    "light": BoxingGloveIconLightSharp,
    "regular": BoxingGloveIconRegularSharp,
    "solid": BoxingGloveIconSolidSharp,
    "thin": BoxingGloveIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxingGloveIconLightSharpDuotone,
    "regular": BoxingGloveIconRegularSharpDuotone,
    "solid": BoxingGloveIconSolidSharpDuotone,
    "thin": BoxingGloveIconThinSharpDuotone,
  },
};

export const BoxingGloveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
