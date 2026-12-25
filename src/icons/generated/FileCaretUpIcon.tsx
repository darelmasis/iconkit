import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCaretUpIconLight as FileCaretUpIconLightClassic, FileCaretUpIconRegular as FileCaretUpIconRegularClassic, FileCaretUpIconSolid as FileCaretUpIconSolidClassic, FileCaretUpIconThin as FileCaretUpIconThinClassic } from "../static/classic/f.js";
import { FileCaretUpIconDefault as FileCaretUpIconDefaultDuotone, FileCaretUpIconLight as FileCaretUpIconLightDuotone, FileCaretUpIconRegular as FileCaretUpIconRegularDuotone, FileCaretUpIconThin as FileCaretUpIconThinDuotone } from "../static/duotone/f.js";
import { FileCaretUpIconLight as FileCaretUpIconLightSharp, FileCaretUpIconRegular as FileCaretUpIconRegularSharp, FileCaretUpIconSolid as FileCaretUpIconSolidSharp, FileCaretUpIconThin as FileCaretUpIconThinSharp } from "../static/sharp/f.js";
import { FileCaretUpIconLight as FileCaretUpIconLightSharpDuotone, FileCaretUpIconRegular as FileCaretUpIconRegularSharpDuotone, FileCaretUpIconSolid as FileCaretUpIconSolidSharpDuotone, FileCaretUpIconThin as FileCaretUpIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCaretUpIconLightClassic,
    "regular": FileCaretUpIconRegularClassic,
    "solid": FileCaretUpIconSolidClassic,
    "thin": FileCaretUpIconThinClassic,
  },
  "duotone": {
    "default": FileCaretUpIconDefaultDuotone,
    "light": FileCaretUpIconLightDuotone,
    "regular": FileCaretUpIconRegularDuotone,
    "thin": FileCaretUpIconThinDuotone,
  },
  "sharp": {
    "light": FileCaretUpIconLightSharp,
    "regular": FileCaretUpIconRegularSharp,
    "solid": FileCaretUpIconSolidSharp,
    "thin": FileCaretUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCaretUpIconLightSharpDuotone,
    "regular": FileCaretUpIconRegularSharpDuotone,
    "solid": FileCaretUpIconSolidSharpDuotone,
    "thin": FileCaretUpIconThinSharpDuotone,
  },
};

export const FileCaretUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
