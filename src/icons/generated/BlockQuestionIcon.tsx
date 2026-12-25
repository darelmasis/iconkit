import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlockQuestionIconLight as BlockQuestionIconLightClassic, BlockQuestionIconRegular as BlockQuestionIconRegularClassic, BlockQuestionIconSolid as BlockQuestionIconSolidClassic, BlockQuestionIconThin as BlockQuestionIconThinClassic } from "../static/classic/b.js";
import { BlockQuestionIconDefault as BlockQuestionIconDefaultDuotone, BlockQuestionIconLight as BlockQuestionIconLightDuotone, BlockQuestionIconRegular as BlockQuestionIconRegularDuotone, BlockQuestionIconThin as BlockQuestionIconThinDuotone } from "../static/duotone/b.js";
import { BlockQuestionIconRegular as BlockQuestionIconRegularPixel } from "../static/pixel/b.js";
import { BlockQuestionIconLight as BlockQuestionIconLightSharp, BlockQuestionIconRegular as BlockQuestionIconRegularSharp, BlockQuestionIconSolid as BlockQuestionIconSolidSharp, BlockQuestionIconThin as BlockQuestionIconThinSharp } from "../static/sharp/b.js";
import { BlockQuestionIconLight as BlockQuestionIconLightSharpDuotone, BlockQuestionIconRegular as BlockQuestionIconRegularSharpDuotone, BlockQuestionIconSolid as BlockQuestionIconSolidSharpDuotone, BlockQuestionIconThin as BlockQuestionIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlockQuestionIconLightClassic,
    "regular": BlockQuestionIconRegularClassic,
    "solid": BlockQuestionIconSolidClassic,
    "thin": BlockQuestionIconThinClassic,
  },
  "duotone": {
    "default": BlockQuestionIconDefaultDuotone,
    "light": BlockQuestionIconLightDuotone,
    "regular": BlockQuestionIconRegularDuotone,
    "thin": BlockQuestionIconThinDuotone,
  },
  "pixel": {
    "regular": BlockQuestionIconRegularPixel,
  },
  "sharp": {
    "light": BlockQuestionIconLightSharp,
    "regular": BlockQuestionIconRegularSharp,
    "solid": BlockQuestionIconSolidSharp,
    "thin": BlockQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlockQuestionIconLightSharpDuotone,
    "regular": BlockQuestionIconRegularSharpDuotone,
    "solid": BlockQuestionIconSolidSharpDuotone,
    "thin": BlockQuestionIconThinSharpDuotone,
  },
};

export const BlockQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
