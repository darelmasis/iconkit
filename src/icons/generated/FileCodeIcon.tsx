import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCodeIconLight as FileCodeIconLightClassic, FileCodeIconRegular as FileCodeIconRegularClassic, FileCodeIconSolid as FileCodeIconSolidClassic, FileCodeIconThin as FileCodeIconThinClassic } from "../static/classic/f.js";
import { FileCodeIconDefault as FileCodeIconDefaultDuotone, FileCodeIconLight as FileCodeIconLightDuotone, FileCodeIconRegular as FileCodeIconRegularDuotone, FileCodeIconThin as FileCodeIconThinDuotone } from "../static/duotone/f.js";
import { FileCodeIconLight as FileCodeIconLightSharp, FileCodeIconRegular as FileCodeIconRegularSharp, FileCodeIconSolid as FileCodeIconSolidSharp, FileCodeIconThin as FileCodeIconThinSharp } from "../static/sharp/f.js";
import { FileCodeIconLight as FileCodeIconLightSharpDuotone, FileCodeIconRegular as FileCodeIconRegularSharpDuotone, FileCodeIconSolid as FileCodeIconSolidSharpDuotone, FileCodeIconThin as FileCodeIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCodeIconLightClassic,
    "regular": FileCodeIconRegularClassic,
    "solid": FileCodeIconSolidClassic,
    "thin": FileCodeIconThinClassic,
  },
  "duotone": {
    "default": FileCodeIconDefaultDuotone,
    "light": FileCodeIconLightDuotone,
    "regular": FileCodeIconRegularDuotone,
    "thin": FileCodeIconThinDuotone,
  },
  "sharp": {
    "light": FileCodeIconLightSharp,
    "regular": FileCodeIconRegularSharp,
    "solid": FileCodeIconSolidSharp,
    "thin": FileCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCodeIconLightSharpDuotone,
    "regular": FileCodeIconRegularSharpDuotone,
    "solid": FileCodeIconSolidSharpDuotone,
    "thin": FileCodeIconThinSharpDuotone,
  },
};

export const FileCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
